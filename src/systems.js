const store={
 get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
};
const Save={
 fresh:()=>({x:WORLD.start.x,y:WORLD.start.y,stars:[],quest:0,open:false,end:false,completed:false}),
 load:()=>store.get('lumina-save'),
 replay:()=>store.get('lumina-replay'),
 write:s=>store.set('lumina-save',s),
 writeReplay:s=>store.set('lumina-replay',s),
 save:s=>G.replaying?Save.writeReplay(s):Save.write(s)
};
const Sound={
 cfg:Object.assign({music:.5,sfx:true},store.get('lumina-audio')),
 start(){
  const A=window.AudioContext||window.webkitAudioContext;
  if(!A)return;
  if(this.ctx){this.ctx.resume();return}
  this.ctx=new A();this.pad=this.ctx.createGain();this.pad.connect(this.ctx.destination);this.volume();
  [130.8,196,261.6,329.6].forEach((f,i)=>{
   const o=this.ctx.createOscillator(),g=this.ctx.createGain(),l=this.ctx.createOscillator(),d=this.ctx.createGain();
   o.frequency.value=f;g.gain.value=.25;l.frequency.value=.05+i*.03;d.gain.value=.2;
   l.connect(d).connect(g.gain);o.connect(g).connect(this.pad);o.start();l.start();
  });
 },
 volume(){if(this.pad)this.pad.gain.value=this.cfg.music*.12;store.set('lumina-audio',this.cfg)},
 chime(...notes){
  if(!this.ctx||!this.cfg.sfx)return;
  notes.forEach((f,i)=>{
   const o=this.ctx.createOscillator(),g=this.ctx.createGain(),t=this.ctx.currentTime+i*.12;
   o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.7);
   o.connect(g).connect(this.ctx.destination);o.start(t);o.stop(t+.7);
  });
 }
};
