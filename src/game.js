function makeTextures(s){
 if(s.textures.exists('glow'))return;
 const c=s.textures.createCanvas('glow',128,128),x=c.context,r=x.createRadialGradient(64,64,0,64,64,64);
 r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.3,'rgba(255,255,255,.3)');r.addColorStop(1,'rgba(255,255,255,0)');
 x.fillStyle=r;x.fillRect(0,0,128,128);c.refresh();
 const g=s.make.graphics({add:false});
 const tex=(key,w,h,draw)=>{g.clear();draw();g.generateTexture(key,w,h)};
 const fill=(col,a=1)=>g.fillStyle(col,a);
 for(const dir of ['down','up','side'])for(let f=0;f<2;f++)tex(dir+f,40,52,()=>{
  fill(0x0b0f2a);g.fillEllipse(14,47-f*3,9,7);g.fillEllipse(26,44+f*3,9,7);
  fill(0x24357a);g.fillTriangle(20,8,3,46,37,46);
  fill(0x3a52a8);g.fillCircle(20,15,12);
  if(dir!=='up'){const o=dir==='side'?5:0;fill(0x0b0f2a);g.fillEllipse(20+o,17,14,13);fill(0x7ee8f2);g.fillCircle(17+o,16,2);if(!o)g.fillCircle(23,16,2)}
  fill(0xffd98a);g.fillCircle(20,29,3);
 });
 tex('fox',60,48,()=>{
  fill(0xffd98a);g.fillEllipse(47,27,22,30);fill(0xfff8e8);g.fillEllipse(28,33,32,22);g.fillCircle(20,20,13);
  g.fillTriangle(8,16,9,1,19,9);g.fillTriangle(22,9,32,1,32,17);
  fill(0x17215a);g.fillCircle(15,20,2);g.fillCircle(25,20,2);g.fillCircle(20,26,2);
 });
 tex('star',36,36,()=>{
  const p=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?7:17;p.push({x:18+Math.cos(a)*d,y:18+Math.sin(a)*d})}
  fill(0xffd98a);g.fillPoints(p,true);fill(0xffffff);g.fillCircle(18,18,4);
 });
 tex('tree',110,130,()=>{
  fill(0x2a2157);g.fillRect(48,70,14,58);
  [[55,45,42,0x173a66],[32,65,28,0x1d4a72],[78,65,28,0x1d4a72],[55,32,27,0x2b628a]].forEach(([a,b,r,col])=>{fill(col);g.fillCircle(a,b,r)});
  fill(0x7ee8f2,.8);[[40,30],[70,45],[30,65],[82,68],[55,60]].forEach(([a,b])=>g.fillCircle(a,b,2));
 });
 tex('ruin',44,90,()=>{fill(0x545b93);g.fillRect(8,14,28,70);fill(0x777fba);g.fillRect(2,6,40,12);g.fillRect(2,78,40,12);fill(0x17215a);g.fillRect(16,24,3,48);g.fillRect(27,24,3,48)});
 tex('stone',40,44,()=>{fill(0xffffff);g.fillEllipse(20,24,32,40);fill(0x17215a,.5);g.fillCircle(20,22,7)});
 tex('flower',16,16,()=>{fill(0xffffff);[[8,3],[13,8],[8,13],[3,8]].forEach(([a,b])=>g.fillCircle(a,b,3));fill(0xffd98a);g.fillCircle(8,8,2)});
 g.destroy();
}
class GameScene extends Phaser.Scene{
 constructor(){super('game')}
 create(){
  G.scene=this;makeTextures(this);
  const {w,h}=WORLD,s=G.state,n=s.chapter||1,one=n===1,rnd=new Phaser.Math.RandomDataGenerator(['lumina']);
  const glow=(x,y,col,sc,a=.5)=>this.add.image(x,y,'glow').setTint(col).setScale(sc).setAlpha(a).setBlendMode('ADD');
  this.makeGlow=glow;
  const bg=this.add.graphics().setDepth(-10);
  bg.fillGradientStyle(...CH[n].bg,1).fillRect(0,0,w,h);
  bg.lineStyle(70,0x6f78c9,.16).beginPath().moveTo(800,1200).lineTo(780,900).lineTo(830,650).lineTo(800,300).strokePath();
  for(let i=0;i<14;i++)glow(rnd.between(0,w),rnd.between(0,h),rnd.pick([0x7ee8f2,0xb9a7ff]),rnd.between(3,5),.12).setDepth(-9);
  for(let i=0;i<220;i++)this.add.image(rnd.between(20,w-20),rnd.between(20,h-20),'flower').setTint(rnd.pick([0x7ee8f2,0xb9a7ff,0x9fb4ff])).setScale(rnd.realInRange(.5,1.1)).setDepth(-5);
  this.solids=this.physics.add.staticGroup();
  const solid=(x,y,key,bw,bh)=>{
   const o=this.solids.create(x,y,key).setDepth(y+30);
   o.body.setSize(bw,bh).setOffset((o.width-bw)/2,o.height-bh);if(key==='tree')o.setTint(CH[n].tree);return o;
  };
  for(let x=50;x<w;x+=95){solid(x,50+rnd.between(-10,15),'tree',60,30);solid(x,h-70,'tree',60,30)}
  for(let y=170;y<h-130;y+=105){solid(45,y,'tree',60,30);solid(w-45,y,'tree',60,30)}
  [[450,420],[380,760],[1180,460],[1230,780],[520,1000],[1090,1010],[500,200],[1130,190]].forEach(p=>solid(p[0],p[1],'tree',34,28));
  if(one)[[580,270],[580,450],[1020,270],[1020,450],[720,180],[880,180]].forEach(p=>solid(p[0],p[1],'ruin',40,24));
  if(one){bg.fillStyle(0x3f8fc4,.5).fillEllipse(1190,640,260,140);glow(1190,640,0x7ee8f2,2.6,.3).setDepth(-8);
  const pond=this.add.zone(1190,640,220,100);this.physics.add.existing(pond,true);this.solids.add(pond);}
  this.stones=(one?STONES:[]).map(d=>({d,img:this.add.image(d.x,d.y,'stone').setTint(d.color).setAlpha(s.open?1:.55).setDepth(d.y),halo:glow(d.x,d.y,d.color,1,s.open?.8:.15),on:false}));
  this.step=0;
  this.stars={};(one?STARS:[]).forEach(d=>{if(!s.stars.includes(d.id)&&(!d.locked||s.open))this.spawnStar(d)});
  const f=WORLD.fox;glow(f.x,f.y,0xffd98a,1.4,.4);
  this.fox=this.physics.add.staticImage(f.x,f.y,'fox').setDepth(f.y);
  this.tweens.add({targets:this.fox,y:f.y-5,duration:900,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.halo=glow(s.x,s.y,0x7ee8f2,1.5,.25);
  this.player=this.physics.add.sprite(s.x,s.y,'down0').setCollideWorldBounds(true);
  this.player.body.setSize(22,16).setOffset(9,34);
  this.physics.world.setBounds(0,0,w,h);
  this.physics.add.collider(this.player,[this.solids,this.fox]);
  const cam=this.cameras.main.setBounds(0,0,w,h).startFollow(this.player,true,.1,.1).fadeIn(700,10,16,48);
  const fit=()=>cam.setZoom(Math.max(this.scale.width/w,this.scale.height/h,Math.min(1.3,this.scale.width/520)));
  fit();this.scale.on('resize',fit);this.events.once('shutdown',()=>this.scale.off('resize',fit));
  for(let i=0;i<60;i++){
   const fly=glow(rnd.between(0,w),rnd.between(0,h),i%3?0xd8ff9a:0x7ee8f2,.15,.9).setDepth(2000);
   this.tweens.add({targets:fly,x:fly.x+rnd.between(-80,80),y:fly.y+rnd.between(-60,60),alpha:.1,duration:rnd.between(1800,4000),yoyo:true,repeat:-1,ease:'Sine.inOut'});
  }
  this.time.addEvent({delay:3500,loop:true,callback:()=>{
   const v=cam.worldView,t=glow(v.x+Math.random()*v.width,v.y+10,0xffffff,.1,1).setScale(.8,.05).setAngle(30).setDepth(2001);
   this.tweens.add({targets:t,x:t.x+260,y:t.y+150,alpha:0,duration:900,onComplete:()=>t.destroy()});
  }});
  this.time.addEvent({delay:4000,loop:true,callback:()=>{if(G.playing)this.save()}});
  this.mission=one?null:new Mission(this,n);if(G.playing&&this.mission&&s.quest===1)this.mission.begin();
  UI.hud();if(!G.playing&&!UI.view)UI.open('menu');
 }
 spawnStar(d){
  const halo=this.makeGlow(d.x,d.y,0xffd98a,1.2,.7).setDepth(d.y-1),img=this.add.image(d.x,d.y,'star').setDepth(d.y);
  this.tweens.add({targets:img,y:d.y-9,angle:12,duration:1200,yoyo:true,repeat:-1,ease:'Sine.inOut'});
  this.tweens.add({targets:halo,scale:1.6,duration:1200,yoyo:true,repeat:-1});
  this.stars[d.id]={d,img,halo};
 }
 collect({d,img,halo}){
  delete this.stars[d.id];G.state.stars.push(d.id);
  this.tweens.killTweensOf([img,halo]);
  this.tweens.add({targets:[img,halo],y:d.y-80,scale:2.5,alpha:0,duration:800,ease:'Cubic.out',onComplete:()=>{img.destroy();halo.destroy()}});
  for(let i=0;i<14;i++){const p=this.makeGlow(d.x,d.y,0xffd98a,.2,1).setDepth(2000),a=i*.45;this.tweens.add({targets:p,x:d.x+Math.cos(a)*70,y:d.y+Math.sin(a)*70,alpha:0,duration:700,onComplete:()=>p.destroy()})}
  Sound.chime(523,659,784,1047);this.save();UI.hud();UI.say([d.memory]);
  $('#dialog b').textContent='Sebuah kenangan kembali';
 }
 near(o,r=70){return Phaser.Math.Distance.Between(this.player.x,this.player.y+12,o.x,o.y)<r}
 target(){
  if(this.near(WORLD.fox,85))return {label:'Bicara dengan Rubah Bulan',fox:true};
  const st=!G.state.open&&this.stones.find(x=>this.near(x.d));
  return st?{label:`Bangunkan batu ${st.d.name}`,st}:null;
 }
 interact(){
  const t=this.target(),s=G.state;if(!t)return;
  if(t.fox){
   const m=this.mission;
   if(s.end)return UI.open('ending');
   if(m){
    if(m.on)UI.say([m.c.intro]);
    else if(s.quest===0)UI.say([m.c.intro],()=>{s.quest=1;this.save();m.begin()});
    return;
   }
   if(s.quest===0)UI.say(LINES.intro,()=>{s.quest=1;this.save()});
   else if(s.quest===2)UI.say(LINES.after,nextChapter);
   else if(s.stars.length<5)UI.say(LINES.waiting);
   else UI.say(LINES.done,()=>{s.quest=2;this.save();nextChapter()});
   return;
  }
  const {d,img,halo}=t.st;
  if(t.st.on)return;
  if(d.id!==ORDER[this.step]){
   this.step=0;this.stones.forEach(x=>{x.on=false;x.img.setAlpha(.55);x.halo.setAlpha(.15)});
   Sound.chime(180);this.cameras.main.shake(200,.004);return;
  }
  t.st.on=true;img.setAlpha(1);halo.setAlpha(.8);Sound.chime(440+this.step*110);
  if(++this.step===3){s.open=true;this.spawnStar(STARS[4]);Sound.chime(784,988,1175);this.save()}
 }
 save(){
  Object.assign(G.state,{x:Math.round(this.player.x),y:Math.round(this.player.y)});
  return Save.write(G.state);
 }
 update(time,delta){
  if(this.mission&&!UI.blocked)this.mission.update(Math.min(delta,50)/1000);
  const p=this.player,k=Input.keys;
  let x=(k.has('d')||k.has('arrowright'))-(k.has('a')||k.has('arrowleft'))||Input.x;
  let y=(k.has('s')||k.has('arrowdown'))-(k.has('w')||k.has('arrowup'))||Input.y;
  if(UI.blocked)x=y=0;
  const m=Math.max(1,Math.hypot(x,y)),moving=Math.hypot(x,y)>.15;
  p.setVelocity(moving?x/m*180:0,moving?y/m*180:0);
  if(moving)this.dir=Math.abs(x)>Math.abs(y)?'side':y<0?'up':'down';
  if(moving&&this.dir==='side')p.setFlipX(x<0);
  p.setTexture((this.dir||'down')+(moving?Math.floor(time/160)%2:0)).setDepth(p.y+20);
  p.setScale(1,moving?1:1+Math.sin(time/500)*.02);
  this.halo.setPosition(p.x,p.y);
  const t=!UI.blocked&&this.target();
  $('#prompt').hidden=!t;if(t)$('#prompt').textContent=t.label;
  $('#act').textContent=t&&t.st?'Aktifkan':'Bicara';
  if(!UI.blocked)Object.values(this.stars).forEach(o=>{if(!UI.lines&&this.near(o.d,45))this.collect(o)});
 }
}
new Phaser.Game({type:Phaser.AUTO,parent:'game',backgroundColor:'#0a1030',scale:{mode:Phaser.Scale.RESIZE,width:'100%',height:'100%'},physics:{default:'arcade'},scene:GameScene});
