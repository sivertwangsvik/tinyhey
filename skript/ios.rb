# Gjør iPhone-prosjektet klart. Kjøres av skyen etter "npx cap add ios". Kan kjøres flere ganger.
require 'xcodeproj'
require 'fileutils'

ID      = ENV.fetch('APP_ID', 'no.tinyhey.app')
VERSJON = ENV.fetch('VERSJON', '1.0')
BYGG    = ENV.fetch('BYGGNR', '1')
TEAM    = ENV['APPLE_TEAM_ID'].to_s
APPDIR  = 'ios/App'
NAVN    = 'HentTilTinyHey'

# Info.plist: det appen må be om lov til, og hvilke filer den tar imot
info_sti = "#{APPDIR}/App/Info.plist"
info = Xcodeproj::Plist.read_from_path(info_sti)
info.merge!(
  'CFBundleDisplayName' => 'Tiny Hey',
  'CFBundleDevelopmentRegion' => 'en',
  'CFBundleLocalizations' => %w[en nb],
  'ITSAppUsesNonExemptEncryption' => false,
  'NSCameraUsageDescription' => 'So you can take a picture of a paper bill. It is read on this phone. / Så du kan ta bilde av en papirregning. Den leses på telefonen.',
  'NSPhotoLibraryUsageDescription' => 'So you can pick a picture of a bill. It is read on this phone. / Så du kan velge et bilde av en regning. Det leses på telefonen.',
  'LSSupportsOpeningDocumentsInPlace' => false,
  'CFBundleDocumentTypes' => [
    { 'CFBundleTypeName' => 'PDF', 'CFBundleTypeRole' => 'Viewer', 'LSHandlerRank' => 'Alternate', 'LSItemContentTypes' => ['com.adobe.pdf'] },
    { 'CFBundleTypeName' => 'Tekst', 'CFBundleTypeRole' => 'Viewer', 'LSHandlerRank' => 'Alternate', 'LSItemContentTypes' => ['public.plain-text'] }
  ],
  'UIRequiredDeviceCapabilities' => ['arm64'],
  'UISupportedInterfaceOrientations' => ['UIInterfaceOrientationPortrait']
)
Xcodeproj::Plist.write_to_path(info, info_sti)

prosjekt = Xcodeproj::Project.open("#{APPDIR}/App.xcodeproj")
app = prosjekt.targets.find { |t| t.name == 'App' } or abort 'Fant ikke App-delen i prosjektet'
gruppe = prosjekt.main_group['App'] or abort 'Fant ikke App-mappa i prosjektet'

app.build_configurations.each do |c|
  s = c.build_settings
  s['PRODUCT_BUNDLE_IDENTIFIER'] = ID
  s['MARKETING_VERSION'] = VERSJON
  s['CURRENT_PROJECT_VERSION'] = BYGG
  s['TARGETED_DEVICE_FAMILY'] = '1'
  s['CODE_SIGN_STYLE'] = 'Automatic'
  s['DEVELOPMENT_TEAM'] = TEAM unless TEAM.empty?
end

# Personvernerklæringen Apple krever at ligger i selve appen
FileUtils.cp('ios-deler/PrivacyInfo.xcprivacy', "#{APPDIR}/App/PrivacyInfo.xcprivacy")
unless gruppe.files.any? { |f| f.path == 'PrivacyInfo.xcprivacy' }
  app.resources_build_phase.add_file_reference(gruppe.new_file('PrivacyInfo.xcprivacy'))
end

# Ikon og åpningsbilde
FileUtils.cp('ios-deler/ikon-1024.png', "#{APPDIR}/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png")
['', '-1', '-2'].each { |x| FileUtils.cp('ios-deler/splash.png', "#{APPDIR}/App/Assets.xcassets/Splash.imageset/splash-2732x2732#{x}.png") }

# Knappen «Hent til Tiny Hey» i delemenyen
if ENV['UTEN_KNAPP'] != 'ja' && prosjekt.targets.none? { |t| t.name == NAVN }
  FileUtils.rm_rf("#{APPDIR}/#{NAVN}")
  FileUtils.cp_r("ios-deler/#{NAVN}", "#{APPDIR}/#{NAVN}")
  del = prosjekt.new_target(:app_extension, NAVN, :ios, '15.0', nil, :swift)
  del.frameworks_build_phase.files.to_a.each(&:remove_from_project) # Swift kobler inn det den trenger selv
  g = prosjekt.main_group.new_group(NAVN, NAVN)
  del.add_file_references([g.new_file('HentHandler.swift')])
  del.add_resources([g.new_file('Action.js'), g.new_file('Media.xcassets')])
  g.new_file('Info.plist')
  del.build_configurations.each do |c|
    c.build_settings.merge!(
      'PRODUCT_BUNDLE_IDENTIFIER' => "#{ID}.hent",
      'PRODUCT_NAME' => '$(TARGET_NAME)',
      'INFOPLIST_FILE' => "#{NAVN}/Info.plist",
      'GENERATE_INFOPLIST_FILE' => 'NO',
      'MARKETING_VERSION' => VERSJON,
      'CURRENT_PROJECT_VERSION' => BYGG,
      'SWIFT_VERSION' => '5.0',
      'IPHONEOS_DEPLOYMENT_TARGET' => '15.0',
      'TARGETED_DEVICE_FAMILY' => '1',
      'CODE_SIGN_STYLE' => 'Automatic',
      'APPLICATION_EXTENSION_API_ONLY' => 'YES',
      'ASSETCATALOG_COMPILER_APPICON_NAME' => 'AppIcon',
      'SKIP_INSTALL' => 'YES',
      'LD_RUNPATH_SEARCH_PATHS' => ['$(inherited)', '@executable_path/Frameworks', '@executable_path/../../Frameworks']
    )
    c.build_settings['DEVELOPMENT_TEAM'] = TEAM unless TEAM.empty?
  end
  app.add_dependency(del)
  legg_inn = app.new_copy_files_build_phase('Embed Foundation Extensions')
  legg_inn.symbol_dst_subfolder_spec = :plug_ins
  fil = legg_inn.add_file_reference(del.product_reference)
  fil.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }
end

# Prøven som trykker seg gjennom appen på en virtuell iPhone. Blir aldri med til butikken.
prove = nil
if ENV['MED_PROVE'] == 'ja'
  FileUtils.rm_rf("#{APPDIR}/Prove")
  FileUtils.cp_r('ios-deler/Prove', "#{APPDIR}/Prove")
  prove = prosjekt.new_target(:ui_test_bundle, 'Prove', :ios, '17.0', nil, :swift)
  prove.frameworks_build_phase.files.to_a.each(&:remove_from_project)
  prove.add_file_references([prosjekt.main_group.new_group('Prove', 'Prove').new_file('Prove.swift')])
  prove.add_dependency(app)
  prove.build_configurations.each do |c|
    c.build_settings.merge!('PRODUCT_BUNDLE_IDENTIFIER' => "#{ID}.prove", 'PRODUCT_NAME' => '$(TARGET_NAME)', 'GENERATE_INFOPLIST_FILE' => 'YES', 'SWIFT_VERSION' => '5.0', 'TEST_TARGET_NAME' => 'App', 'TARGETED_DEVICE_FAMILY' => '1', 'CODE_SIGN_STYLE' => 'Automatic', 'IPHONEOS_DEPLOYMENT_TARGET' => '17.0')
  end
end

prosjekt.save

skjema = Xcodeproj::XCScheme.new
skjema.add_build_target(app)
skjema.set_launch_target(app)
skjema.add_test_target(prove) if prove
skjema.save_as(prosjekt.path, 'App', true)
puts "Klar: #{prosjekt.targets.map(&:name).join(', ')} (#{ID}, #{VERSJON}, bygg #{BYGG})"
