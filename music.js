'use strict';
(()=>{
 const button=document.getElementById('music'),picker=document.getElementById('trackFiles');
 if(!button||!picker)return;
 const originals=Array.isArray(window.privatePopovMusic)&&window.privatePopovMusic.length?window.privatePopovMusic:['office-loop.mp3'];
 const player=new Audio();player.id='officeAudio';player.hidden=true;player.preload='none';player.volume=.65;document.body.append(player);
 let tracks=originals.slice(),custom=[],index=0,enabled=true,activated=false,loading=false;
 try{enabled=localStorage.getItem('popov-music')!=='off'}catch{}
 const update=()=>{
   button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'♫ Музыка':'♫ Выкл.';
   button.title=!enabled?'Включить фоновую музыку':custom.length?'Твои файлы играют локально':'Тихая фоновая музыка';
 };
 const start=()=>{
   if(!enabled||!activated||document.hidden||loading||!player.paused)return;
   if(!player.getAttribute('src'))player.src=tracks[index];
   loading=true;player.play().then(()=>{loading=false;if(!enabled||document.hidden)player.pause()}).catch(()=>{loading=false})
 };
 const change=()=>{
  player.pause();loading=false;index=0;player.src=tracks[0];activated=true;update();start();
 };
 button.addEventListener('click',()=>{
   enabled=!enabled;activated=true;try{localStorage.setItem('popov-music',enabled?'on':'off')}catch{}
   if(enabled)start();else player.pause();update();
 });
 picker.addEventListener('change',()=>{
   const a=[...picker.files].filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f.name));
   if(!a.length)return;custom.forEach(URL.revokeObjectURL);custom=a.map(v=>URL.createObjectURL(v));tracks=custom.slice();
   enabled=true;try{localStorage.setItem('popov-music','on')}catch{}change();
 });
 player.addEventListener('ended',()=>{index=(index+1)%tracks.length;player.src=tracks[index];start()});
 player.addEventListener('error',()=>{button.title='Не удалось открыть выбранное аудио'});
 document.addEventListener('click',e=>{if(e.target.closest('#music,.local-tracks'))return;activated=true;start()});
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Escape'||e.target===button)return;activated=true;start()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause();else start()});
 update();
})();
