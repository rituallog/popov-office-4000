'use strict';
(()=>{
 const button=document.getElementById('music'),picker=document.getElementById('trackFiles'),next=document.getElementById('trackNext');
 if(!button||!picker)return;
 const pins=[
  {url:'office-loop.mp3',name:'Офисный ритм'},
  {url:'office-late.mp3',name:'Вечерняя смена'}
 ];
 const originals=Array.isArray(window.privatePopovMusic)&&window.privatePopovMusic.length?window.privatePopovMusic:pins;
 const player=new Audio();player.id='officeAudio';player.hidden=true;player.preload='none';player.volume=.65;document.body.append(player);
 let tracks=originals.slice(),custom=[],index=0,enabled=true,activated=false,loading=false,token=0;
 try{enabled=localStorage.getItem('popov-music')!=='off'}catch{}
 const current=()=>tracks[index];
 const update=()=>{
   button.setAttribute('aria-pressed',String(enabled));button.querySelector('span').textContent=enabled?'Музыка':'Без музыки';
   button.title=!enabled?'Включить фоновую музыку':'Сейчас: '+current().name;
   if(next){next.disabled=tracks.length<2;next.title=tracks.length<2?'Добавьте второй трек через «Плейлист»':'Сейчас: '+current().name+' · следующий трек';next.setAttribute('aria-label','Следующий трек · сейчас '+current().name)}
 };
 const start=()=>{
   if(!enabled||!activated||document.hidden||loading||!player.paused)return;
   if(!player.getAttribute('src'))player.src=current().url;
   loading=true;const q=++token;
   player.play().then(()=>{if(q!==token)return;loading=false;if(!enabled||document.hidden)player.pause()}).catch(()=>{if(q===token)loading=false})
 };
 const change=n=>{
  player.pause();loading=false;token++;index=(n+tracks.length)%tracks.length;
  player.src=current().url;activated=true;update();start();
 };
 function setEnabled(v){
  enabled=v;try{localStorage.setItem('popov-music',v?'on':'off')}catch{}
  if(enabled)start();else player.pause();update();
 }
 button.addEventListener('click',()=>{activated=true;setEnabled(!enabled)});
 if(next)next.addEventListener('click',()=>{if(tracks.length<2)return;enabled=true;try{localStorage.setItem('popov-music','on')}catch{}change(index+1)});
 picker.addEventListener('change',()=>{
   const a=[...picker.files].filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f.name));
   if(!a.length)return;custom.forEach(t=>URL.revokeObjectURL(t.url));
   custom=a.map(v=>({url:URL.createObjectURL(v),name:v.name.replace(/\.[^.]+$/,'')}));tracks=custom.slice();
   enabled=true;try{localStorage.setItem('popov-music','on')}catch{}change(0);
 });
 player.addEventListener('ended',()=>change(index+1));
 player.addEventListener('error',()=>{button.title='Не удалось открыть выбранное аудио'});
 document.addEventListener('click',e=>{if(e.target.closest('#music,#trackNext,.local-tracks'))return;activated=true;start()});
 document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.key==='Escape'||e.target===button||e.target===next)return;activated=true;start()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause();else start()});
 update();
})();
