package no.tinyhey.tlf;

import android.content.ContentResolver;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Parcelable;
import android.provider.OpenableColumns;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/** Tar imot tekst og PDF som andre apper deler, og lar appen bruke telefonens egne stemmer. */
@CapacitorPlugin(name = "TinyTlf")
public class TinyTlfPlugin extends Plugin {

    private static final int MAKS = 15 * 1024 * 1024;
    private static final int MAKS_FILER = 8;

    private Intent ventende = null;
    private TextToSpeech tale = null;
    private boolean taleKlar = false;
    private final List<PluginCall> venterPaaStemmer = new ArrayList<>();

    @Override
    public void load() {
        Intent i = getActivity().getIntent();
        boolean fraHistorikk = i != null && (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0;
        if (erDeling(i) && !fraHistorikk) {
            ventende = i;
        }
    }

    @Override
    protected void handleOnNewIntent(Intent i) {
        super.handleOnNewIntent(i);
        if (erDeling(i)) {
            ventende = i;
            notifyListeners("delt", new JSObject(), true);
        }
    }

    @Override
    protected void handleOnDestroy() {
        if (tale != null) {
            tale.shutdown();
            tale = null;
        }
        super.handleOnDestroy();
    }

    private static boolean erDeling(Intent i) {
        if (i == null || i.getAction() == null) {
            return false;
        }
        String a = i.getAction();
        return Intent.ACTION_SEND.equals(a) || Intent.ACTION_SEND_MULTIPLE.equals(a) || Intent.ACTION_PROCESS_TEXT.equals(a) || (Intent.ACTION_VIEW.equals(a) && "application/pdf".equals(i.getType()));
    }

    /** Gir appen det som ble delt, én gang. */
    @PluginMethod
    public void hentDelt(final PluginCall call) {
        final Intent i = ventende;
        ventende = null;
        if (i == null) {
            call.resolve();
            return;
        }
        new Thread(() -> {
            JSObject ut = new JSObject();
            JSArray filer = new JSArray();
            CharSequence t = Intent.ACTION_PROCESS_TEXT.equals(i.getAction()) ? i.getCharSequenceExtra(Intent.EXTRA_PROCESS_TEXT) : i.getCharSequenceExtra(Intent.EXTRA_TEXT);
            ut.put("tekst", t == null ? "" : t.toString());
            boolean feilet = false;
            for (Uri u : adresser(i)) {
                JSObject f = lesFil(u);
                if (f != null) {
                    filer.put(f);
                } else {
                    feilet = true;
                }
            }
            ut.put("filer", filer);
            ut.put("feilet", feilet);
            call.resolve(ut);
        }).start();
    }

    @SuppressWarnings("deprecation")
    private List<Uri> adresser(Intent i) {
        List<Uri> ut = new ArrayList<>();
        if (Intent.ACTION_VIEW.equals(i.getAction())) {
            if (i.getData() != null) {
                ut.add(i.getData());
            }
        } else if (Intent.ACTION_SEND_MULTIPLE.equals(i.getAction())) {
            ArrayList<Parcelable> alle = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
            if (alle != null) {
                for (Parcelable p : alle) {
                    if (p instanceof Uri && ut.size() < MAKS_FILER) {
                        ut.add((Uri) p);
                    }
                }
            }
        } else {
            Parcelable p = i.getParcelableExtra(Intent.EXTRA_STREAM);
            if (p instanceof Uri) {
                ut.add((Uri) p);
            }
        }
        return ut;
    }

    private JSObject lesFil(Uri u) {
        /* Bare filer en annen app har delt, aldri en adresse rett inn i telefonens lager */
        if (!ContentResolver.SCHEME_CONTENT.equals(u.getScheme()) || (getContext().getPackageName() + ".fileprovider").equals(u.getAuthority())) {
            return null;
        }
        ContentResolver r = getContext().getContentResolver();
        try (InputStream inn = r.openInputStream(u)) {
            if (inn == null) {
                return null;
            }
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            byte[] del = new byte[16384];
            int n;
            while ((n = inn.read(del)) > 0) {
                b.write(del, 0, n);
                if (b.size() > MAKS) {
                    return null;
                }
            }
            JSObject f = new JSObject();
            String type = r.getType(u);
            f.put("navn", navn(r, u));
            f.put("type", type == null ? "" : type);
            f.put("data", Base64.encodeToString(b.toByteArray(), Base64.NO_WRAP));
            return f;
        } catch (Exception e) {
            return null;
        }
    }

    private static String navn(ContentResolver r, Uri u) {
        try (Cursor c = r.query(u, new String[] { OpenableColumns.DISPLAY_NAME }, null, null, null)) {
            if (c != null && c.moveToFirst() && c.getString(0) != null) {
                return c.getString(0);
            }
        } catch (Exception e) {
            /* Navnet er bare til pynt */
        }
        return "fil";
    }

    /* Stemmer */

    @PluginMethod
    public void stemmer(PluginCall call) {
        if (taleKlar) {
            call.resolve(alleStemmer());
            return;
        }
        synchronized (venterPaaStemmer) {
            venterPaaStemmer.add(call);
        }
        if (tale == null) {
            tale = new TextToSpeech(getContext(), status -> {
                taleKlar = status == TextToSpeech.SUCCESS && tale != null;
                if (taleKlar) {
                    lyttTilTale();
                }
                JSObject svar = alleStemmer();
                synchronized (venterPaaStemmer) {
                    for (PluginCall c : venterPaaStemmer) {
                        c.resolve(svar);
                    }
                    venterPaaStemmer.clear();
                }
            });
        }
    }

    private JSObject alleStemmer() {
        JSArray L = new JSArray();
        try {
            if (taleKlar && tale.getVoices() != null) {
                for (Voice v : tale.getVoices()) {
                    String s = v.getLocale().getLanguage();
                    boolean mangler = v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
                    if (mangler || v.isNetworkConnectionRequired() || !(s.equals("nb") || s.equals("no") || s.equals("nn") || s.equals("en"))) {
                        continue;
                    }
                    JSObject o = new JSObject();
                    o.put("navn", v.getName());
                    o.put("sprak", v.getLocale().toLanguageTag());
                    o.put("nett", false);
                    L.put(o);
                }
            }
        } catch (Exception e) {
            /* Noen telefoner har ingen stemmer. Da er appen bare stille. */
        }
        JSObject ut = new JSObject();
        ut.put("stemmer", L);
        return ut;
    }

    private void lyttTilTale() {
        tale.setOnUtteranceProgressListener(
            new UtteranceProgressListener() {
                @Override
                public void onStart(String id) {
                    si(id, "start");
                }

                @Override
                public void onDone(String id) {
                    si(id, "slutt");
                }

                @Override
                public void onError(String id) {
                    si(id, "feil");
                }
            }
        );
    }

    private void si(String id, String hva) {
        JSObject o = new JSObject();
        o.put("id", id);
        o.put("hva", hva);
        notifyListeners("tale", o);
    }

    @PluginMethod
    public void snakk(PluginCall call) {
        String id = call.getString("id", "u");
        if (!taleKlar) {
            si(id, "feil");
            call.resolve();
            return;
        }
        String vil = call.getString("stemme", "");
        String sprak = call.getString("sprak", "nb-NO");
        tale.setLanguage(Locale.forLanguageTag(sprak));
        if (tale.getVoices() != null) {
            for (Voice v : tale.getVoices()) {
                if (v.getName().equals(vil)) {
                    tale.setVoice(v);
                }
            }
        }
        tale.setSpeechRate(call.getFloat("fart", 1f));
        tale.setPitch(call.getFloat("tone", 1f));
        if (tale.speak(call.getString("t", ""), TextToSpeech.QUEUE_FLUSH, null, id) != TextToSpeech.SUCCESS) {
            si(id, "feil");
        }
        call.resolve();
    }

    @PluginMethod
    public void stopp(PluginCall call) {
        if (tale != null) {
            tale.stop();
        }
        call.resolve();
    }
}
