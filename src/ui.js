const $=s=>document.querySelector(s);
const G={state:Save.load()||Save.fresh(),playing:false,replaying:false,scene:null};
const Input={keys:new Set(),x:0,y:0,clear(){this.keys.clear();this.x=this.y=0;$('#joy i').style.transform=''}};
const UI={
 view:null,lines:null,
 get blocked(){return !G.playing||!!this.view||!!this.lines},
 hud(){
  const s=G.state,n=s.chapter||1,c=s.stars.length;
  $('#count').textContent=n===1?`Bab 1 · ★ ${c}/5`:`Bab ${n}`;
  $('#quest').textContent=s.end?'Perjalananmu lengkap':s.quest===0?`${CH[n].name}: bicaralah dengan Rubah Bulan`:n>1?CH[n].intro:c<5?'Kumpulkan lima Pecahan Bintang':'Kembali ke Rubah Bulan';
 },
 say(lines,done){this.lines=[...lines];this.done=done;Input.clear();$('#dialog').hidden=false;$('#dialog b').textContent='Rubah Bulan Kecil';this.next()},
 next(){
  if(!this.lines)return;
  if(this.lines.length){$('#dialog p').textContent=this.lines.shift();Sound.chime(660);return}
  this.lines=null;$('#dialog').hidden=true;if(this.done)this.done();this.hud();
 },
 open(view){
  this.view=view;Input.clear();
  const s=G.state,p=$('#panel'),box=$('.box');
  const b=(id,label,off)=>`<button data-open="${id}" ${off?'disabled':''}>${label}</button>`;
  const replay=(n,label='Mainkan ulang')=>{
    const completed=!!(s.completed||s.end);
    return `<button data-replay="${n}" ${!completed?'disabled':''}>${completed?label:'Terkunci'}</button>`;
  };
  const back=b(G.playing?'close':'menu',G.playing?'Kembali bermain':'Kembali');
  const found=STARS.filter(x=>s.stars.includes(x.id));
  const pages={
   menu:()=>`<h1>LUMINA</h1><div>Setiap mimpi menyimpan cerita yang terlupakan.</div>${b('new','Permainan baru')}${b('continue','Lanjutkan',!Save.load())}${b('continue-replay','Lanjutkan replay',!Save.replay())}${s.completed||s.end?b('journey','Perjalanan Bab 1–12'):''}${b('settings','Pengaturan')}${b('credits','Kredit')}`,
   journey:()=>`<h2>Perjalanan 12 Bab</h2>${s.completed||s.end?`<div class="chapter-list">${CH.slice(1).map((c,i)=>`<div class="chapter-row"><span><b>${i+1}. ${c.name}</b></span>${replay(i+1)}</div>`).join('')}</div>`:'<p>Selesaikan Bab 12 terlebih dahulu untuk membuka replay perjalanan.</p>'}${back}`,
   settings:()=>`<h2>Suara</h2><label>Volume musik<input id="vol" type="range" min="0" max="1" step="0.05" value="${Sound.cfg.music}"></label>${b('sfx','Efek suara: '+(Sound.cfg.sfx?'nyala':'mati'))}${G.playing?b('pause','Kembali'):back}`,
   credits:()=>`<h2>Kredit</h2><p>LUMINA. Cerita, grafis, dan suara dibuat khusus untuk proyek ini. Dibangun dengan Phaser 3.</p>${back}`,
   inventory:()=>`<h2>Tas</h2><p>${found.length?'★ Pecahan Bintang × '+found.length:'Tasmu masih kosong. Carilah cahaya keemasan.'}</p>${back}`,
   journal:()=>`<h2>Jurnal</h2>${s.quest?'<p>Rubah Bulan meminta lima Pecahan Bintang. Bangunkan batu reruntuhan: ungu, emas, biru.</p>':'<p>Kamu terbangun tanpa nama. Seekor rubah menunggu di dekatmu.</p>'}${found.map(x=>`<p>${x.memory}</p>`).join('')}${CH.slice(1,s.end?13:s.chapter||1).map(c=>`<p><i>“${c.quote}”</i></p>`).join('')}${back}`,
   map:()=>`<h2>Peta 12 bab</h2><div class="chapter-list">${CH.slice(1).map((c,i)=>{const n=s.chapter||1;return `<div class="chapter-row"><span><b>${i+1}. ${c.name}</b><br><small>${i+1<n||s.end?'Selesai ✓':i+1===n?'Kamu di sini':'Terkunci'}</small></span>${replay(i+1)}</div>`}).join('')}</div>${back}`,
   ending:()=>`<h2>Untukmu, Pengembara</h2><p>Satu tahun sudah kamu berjalan. Ada hari yang terang, ada malam yang rasanya tak selesai. Tapi lihat, kamu sampai di sini.</p><p>Di awal 2027 ini, kamu tidak harus langsung hebat. Cukup mulai lagi, dengan hati yang sedikit lebih berani.</p><p>Yang jatuh mengajarimu bangkit. Yang pergi mengajarimu menghargai. Yang bertahan mengajarimu pulang.</p><p><b>Perjalananmu bukan beban di belakang, melainkan lentera untuk langkah di depan.</b></p><p>Selamat tahun baru 2027. Teruslah berjalan. ✨</p>${back}${b('quit','Ke menu utama')}`,
   pause:()=>`<h2>Jeda</h2>${b('close','Lanjutkan')}${b('save','Simpan')}${b('settings','Pengaturan')}${b('quit','Simpan dan ke menu utama')}`
  };
  p.className=G.playing?'':'menu';p.hidden=false;box.innerHTML=pages[view]();
 },
 close(){this.view=null;$('#panel').hidden=true},
 play(state,replaying=false){G.state=state;G.replaying=replaying;G.playing=true;this.close();$('#hud').hidden=false;this.hud();G.scene.scene.restart()},
 click(el){
  const id=el.dataset.open;Sound.start();
  if(id==='new'){
   if(Save.load()&&!el.dataset.sure){el.dataset.sure=1;el.textContent='Ketuk lagi untuk menghapus simpanan';return}
   const s=Save.fresh();Save.write(s);G.replaying=false;this.play(s,false);
  }else if(id==='continue'){G.replaying=false;this.play(Save.load(),false)}
  else if(id==='continue-replay')this.play(Save.replay(),true);
  else if(id==='close')this.close();
  else if(id==='journey'&&!G.state.completed&&!G.state.end)this.open('menu');
  else if(id==='sfx'){Sound.cfg.sfx=!Sound.cfg.sfx;Sound.volume();this.open('settings')}
  else if(id==='save'){el.textContent=G.scene.save()?'Tersimpan':'Browser ini memblokir penyimpanan'}
  else if(id==='quit'){G.scene.save();G.playing=false;$('#hud').hidden=true;this.open('menu')}
  else if(!this.lines)this.open(id);
 }
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-open]');if(el){el.blur();UI.click(el)}});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-replay]');
 if(!el)return;
 const chapter=Number(el.dataset.replay);
 if(!G.state.completed&&!G.state.end)return;
 const state={x:WORLD.start.x,y:WORLD.start.y,stars:[],quest:chapter===1?0:1,open:false,chapter,end:false,completed:true};
 Save.writeReplay(state);
 UI.play(state,true);
});
document.addEventListener('input',e=>{if(e.target.id==='vol'){Sound.cfg.music=+e.target.value;Sound.volume()}});
$('#dialog').onclick=()=>UI.next();
$('#act').onclick=()=>{if(!UI.blocked)G.scene.interact()};
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k.startsWith('arrow')||k===' ')e.preventDefault();
 Input.keys.add(k);
 if(e.repeat||!G.playing)return;
 if(UI.lines){if(['e',' ','enter'].includes(k)){e.preventDefault();UI.next()}return}
 const panel={i:'inventory',j:'journal',m:'map'}[k];
 if(k==='escape')UI.view?UI.close():UI.open('pause');
 else if(panel)UI.view===panel?UI.close():UI.open(panel);
 else if(k==='e'&&!UI.view)G.scene.interact();
});
addEventListener('keyup',e=>Input.keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>Input.clear());
const joy=$('#joy');
function steer(e){
 const r=joy.getBoundingClientRect();let x=(e.clientX-r.left-58)/45,y=(e.clientY-r.top-58)/45;
 const m=Math.max(1,Math.hypot(x,y));Input.x=x/m;Input.y=y/m;
 $('#joy i').style.transform=`translate(${Input.x*36}px,${Input.y*36}px)`;
}
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);steer(e)};
joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))steer(e)};
joy.onpointerup=joy.onpointercancel=()=>Input.clear();
