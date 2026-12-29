/* Outside Claude: save files with the browser itself, and work offline */
self.claude={use:async n=>n!=='downloads'?null:{save:async({filename,data})=>{
  const type=/\.png$/.test(filename)?'image/png':/\.ics$/.test(filename)?'text/calendar':'application/octet-stream',f=new File([data],filename,{type});
  if(type==='image/png'&&matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}}};
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
