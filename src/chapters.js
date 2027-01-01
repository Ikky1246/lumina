const CH=[null,
{name:'Padang yang Tertidur',bg:[0x0a1030,0x17215a,0x123a55,0x2a1f5c],tree:0xffffff,quote:'Setiap perjalanan dimulai dari keberanian untuk bangun.'},
{name:'Hutan Berbisik',type:'simon',bg:[0x061a1c,0x0f3b34,0x0a2a2a,0x173a2f],tree:0x9dffc8,intro:'Batu-batu hutan berbisik. Perhatikan urutan nyalanya, lalu injak dengan urutan yang sama.',quote:'Orang yang mau mendengar akan menemukan jalannya.'},
{name:'Lembah Kunang-Kunang',type:'escort',bg:[0x14102e,0x2d2a4a,0x1c2b33,0x3a2f3f],tree:0xffe6a0,intro:'Kunang-kunang tersesat. Jemput mereka (maksimal dua), lalu antar ke lentera di utara.',quote:'Menerangi jalan orang lain tidak membuat cahayamu berkurang.'},
{name:'Pulau Melayang',type:'timed',bg:[0x24509a,0x5a7fd0,0x7a6fc0,0xb08fd0],tree:0xe0f0ff,intro:'Angin akan membawa bulu-bulu langit pergi. Kumpulkan delapan dalam 40 detik!',quote:'Waktu tidak menunggu, tapi selalu memberi kesempatan mencoba lagi.'},
{name:'Rawa Bayangan',type:'shadow',bg:[0x0b0b16,0x1d1830,0x101a1f,0x241530],tree:0x8a7ab0,intro:'Ambil enam kristal. Jangan sampai bayangan menyentuhmu!',quote:'Rasa takut mengecil saat kamu tetap melangkah.'},
{name:'Samudra Kenangan',type:'pairs',bg:[0x031a3a,0x0a4a72,0x063352,0x12305e],tree:0x6fd8ff,intro:'Cocokkan delapan kerang menjadi empat pasang kenangan.',quote:'Kenangan baik adalah rumah yang bisa kamu bawa ke mana saja.'},
{name:'Menara Lentera',type:'lights',bg:[0x1a0f28,0x44284a,0x2a1a35,0x55333f],tree:0xffc0a0,intro:'Nyalakan semua lentera. Tiap lentera juga mengubah tetangganya.',quote:'Satu pilihanmu bisa menyalakan harapan di sekitarmu.'},
{name:'Perpustakaan Bisikan',type:'riddle',bg:[0x1c1420,0x3b2b3a,0x2b2230,0x40304a],tree:0xd8b8a0,intro:'Jawab tiga teka-teki. Sentuh jawaban yang menurutmu benar.',quote:'Bertanya adalah awal dari mengerti.'},
{name:'Bukit Petak Umpet',type:'hotcold',bg:[0x102a20,0x2f5a3a,0x1f4430,0x4a5a35],tree:0xc8ff90,intro:'Anak rubah bersembunyi. Berjalanlah dan ikuti petunjuk panas atau dingin. Temukan tiga kali.',quote:'Yang berharga sering menunggu untuk dicari dengan sabar.'},
{name:'Taman Hening',type:'still',bg:[0x152040,0x38487a,0x2c5a66,0x574a7a],tree:0xffc8e8,intro:'Berdiri diam di tiap lingkaran cahaya selama tiga detik.',quote:'Berhenti sejenak bukan berarti menyerah.'},
{name:'Langit Bintang Jatuh',type:'chase',bg:[0x05061a,0x141650,0x0b1038,0x2a165a],tree:0xa0a8ff,intro:'Bintang nakal itu selalu lari. Tangkap dia lima kali!',quote:'Impian yang menjauh tetap bisa dikejar, selangkah demi selangkah.'},
{name:'Cahaya Bintang Terakhir',type:'finale',bg:[0x14103a,0x4a3478,0x2a2a68,0x8a5a70],tree:0xffe0a0,intro:'Semua pelajaranmu menjadi cahaya. Kumpulkan satu per satu.',quote:'Kamu tidak lagi orang yang sama seperti saat pertama terbangun.'}
];
const SPOTS=[[600,600],[1000,600],[700,450],[900,450],[550,850],[1050,850],[300,600],[1300,600],[800,300],[350,300],[1300,320],[650,1050],[950,1060],[250,900],[1380,950],[800,580]];
const RIDDLES=[['Aku mengikutimu saat terang, menghilang saat gelap.',['Bayangan','Angin','Hujan']],['Makin dibagi, aku makin bertambah.',['Kebahagiaan','Kue','Uang']],['Aku tak bisa diulang, hanya bisa dikenang.',['Waktu','Lagu','Jalan']]];
const pick=a=>Phaser.Utils.Array.Shuffle([...a]);

function nextChapter(){
 const s=G.state;Object.assign(s,{chapter:(s.chapter||1)+1,quest:0,x:WORLD.start.x,y:WORLD.start.y});
 Save.save(s);G.scene.scene.restart();
}
class Mission{
 constructor(sc,n){this.sc=sc;this.n=n;this.c=CH[n];this.nodes=[];this.count=0;this.t=0;this.on=false}
 node(p,tex,tint,scale=1,label){
  const [x,y]=p,halo=this.sc.makeGlow(x,y,tint,1,.6).setDepth(y-1),img=this.sc.add.image(x,y,tex).setTint(tint).setScale(scale).setDepth(y);
  const me=this.sc.player,o={x,y,img,halo,in:Math.hypot(x-me.x,y-me.y-12)<45};
  if(label)o.text=this.sc.add.text(x,y+28,label,{fontFamily:'Nunito',fontSize:'17px',color:'#fff',stroke:'#000',strokeThickness:4}).setOrigin(.5).setDepth(3000);
  this.nodes.push(o);return o;
 }
 move(o,x,y){o.x=x;o.y=y;o.img.setPosition(x,y).setDepth(y);o.halo.setPosition(x,y)}
 remove(o){Phaser.Utils.Array.Remove(this.nodes,o);o.img.destroy();o.halo.destroy();o.text?.destroy()}
 clear(){[...this.nodes].forEach(o=>this.remove(o))}
 info(t){$('#count').textContent=t}
 begin(){
  this.on=true;this.clear();this.count=0;this.t=0;const type=this.c.type,spots=pick(SPOTS);
  if(type==='simon'){this.stones=[0x7ee8f2,0xb9a7ff,0xffd98a,0xff9ab0].map((c,i)=>this.node(SPOTS[i],'stone',c));this.seq=[0,1,2,3,0].map(()=>Phaser.Math.Between(0,3));this.replay()}
  if(type==='escort'){this.carry=[];this.goal=this.node([800,300],'stone',0xffd98a,1.6,'Lentera');spots.filter(p=>p[1]>400).slice(0,6).forEach(p=>this.node(p,'flower',0xd8ff9a,1.5).fly=true)}
  if(type==='timed'){this.t=40;spots.slice(0,8).forEach(p=>this.node(p,'flower',0xffffff,2))}
  if(type==='shadow'){spots.slice(0,6).forEach(p=>this.node(p,'star',0x7ee8f2));this.shadows=this.shadows||[0,1,2].map(()=>this.sc.add.image(0,0,'glow').setTint(0x000000).setScale(.9).setDepth(2500));this.shadows.forEach((d,i)=>d.setPosition([200,800,1400][i],200))}
  if(type==='pairs'){this.first=null;this.wait=0;const cols=pick([0,1,2,3,0,1,2,3]);spots.slice(0,8).forEach((p,i)=>this.node(p,'stone',0x8890b0).col=[0xff7a90,0x7ee8f2,0xffd98a,0x9dff9a][cols[i]])}
  if(type==='lights')this.lamps=[0,1,2,3,4].map(i=>{const o=this.node([500+i*150,550],'stone',0x555a80);o.i=i;o.lit=false;return o});
  if(type==='riddle')this.ask();
  if(type==='hotcold')this.hide();
  if(type==='still')spots.slice(0,4).forEach(p=>this.node(p,'flower',0xb9a7ff,3));
  if(type==='chase')this.node(spots[0],'star',0xffd98a,1.3).run=true;
  if(type==='finale')this.node(spots[0],'star',0xffd98a,1.3);
 }
 replay(){this.step=0;this.show=0;this.t=-1}
 ask(){this.clear();const [q,a]=RIDDLES[this.count];pick(a).forEach((w,i)=>this.node([[600,580],[800,520],[1000,580]][i],'star',0xb9a7ff,1,w).ok=w===a[0]);UI.say([q])}
 hide(){this.secret=pick(SPOTS.filter(p=>Math.hypot(p[0]-this.sc.player.x,p[1]-this.sc.player.y)>350))[0]}
 win(){
  this.on=false;this.clear();this.shadows?.forEach(d=>d.destroy());Sound.chime(523,659,784,1047);
  UI.say([this.c.quote],()=>{
   if(this.n<12)return nextChapter();
   G.state.quest=2;G.state.end=true;G.state.completed=true;Save.save(G.state);UI.open('ending');
  });
  $('#dialog b').textContent=`Bab ${this.n} selesai`;
 }
 touch(o){
  const type=this.c.type;Sound.chime(660);
  if(type==='simon'){
   if(this.show<this.seq.length)return;
   if(this.stones.indexOf(o)!==this.seq[this.step]){Sound.chime(180);this.replay()}
   else if(++this.step===this.seq.length)this.win();
  }else if(type==='escort'){
   if(o.fly&&!this.carry.includes(o)&&this.carry.length<2)this.carry.push(o);
   if(o===this.goal){this.count+=this.carry.length;this.carry.forEach(f=>this.remove(f));this.carry=[];if(this.count>=6)this.win()}
  }else if(type==='timed'||type==='shadow'){
   this.remove(o);if(++this.count===(type==='timed'?8:6))this.win();
  }else if(type==='pairs'){
   if(this.wait>0||o===this.first||o.done)return;
   o.img.setTint(o.col);o.halo.setTint(o.col);
   if(!this.first)this.first=o;
   else if(this.first.col===o.col){o.done=this.first.done=true;this.first=null;if(++this.count===4)this.win()}
   else{this.miss=[this.first,o];this.first=null;this.wait=1}
  }else if(type==='lights'){
   this.lamps.filter(l=>Math.abs(l.i-o.i)<2).forEach(l=>{l.lit=!l.lit;const c=l.lit?0xffd98a:0x555a80;l.img.setTint(c);l.halo.setTint(c)});
   if(this.lamps.every(l=>l.lit))this.win();
  }else if(type==='riddle'){
   if(!o.ok){Sound.chime(180);UI.say(['Hmm, coba pikirkan lagi.'])}
   else if(++this.count===3)this.win();else this.ask();
  }else if(type==='chase'){
   if(++this.count===5)this.win();else this.move(o,...pick(SPOTS)[0]);
  }else if(type==='finale'){
   const lesson=CH[++this.count].quote;this.remove(o);
   UI.say([lesson],()=>{if(this.count===11)this.win();else this.node(pick(SPOTS)[0],'star',0xffd98a,1.3)});
  }
 }
 update(dt){
  if(!this.on)return;
  const type=this.c.type,p=this.sc.player,px=p.x,py=p.y+12;
  const dist=(x,y)=>Math.hypot(x-px,y-py);
  let text=`${this.count}`;
  if(type==='simon'){
   this.t+=dt;const i=Math.floor(this.t/.8);
   if(this.show<this.seq.length){
    this.stones.forEach((o,j)=>o.halo.setScale(i>=0&&j===this.seq[i]&&this.t%.8<.5?2.4:.6));
    this.show=Math.max(0,i);text='Perhatikan';
   }else{this.stones.forEach(o=>o.halo.setScale(o.in?1.8:1));text=`${this.step} / 5`}
  }
  if(type==='escort'){this.carry.forEach((f,i)=>this.move(f,f.x+(px-30-i*22-f.x)*.08,f.y+(py-30-f.y)*.08));text=`${this.count} / 6`}
  if(type==='timed'){this.t-=dt;text=`${this.count} / 8 · ${Math.ceil(this.t)} dtk`;if(this.t<=0){Sound.chime(180);this.begin()}}
  if(type==='shadow'){
   text=`${this.count} / 6`;
   for(const d of this.shadows){
    const a=Math.atan2(py-d.y,px-d.x);d.x+=Math.cos(a)*55*dt;d.y+=Math.sin(a)*55*dt;
    if(dist(d.x,d.y)<32){Sound.chime(180);p.setPosition(WORLD.start.x,WORLD.start.y);this.begin();break}
   }
  }
  if(type==='pairs'){text=`${this.count} / 4`;if(this.wait>0&&(this.wait-=dt)<=0)this.miss.forEach(o=>{o.img.setTint(0x8890b0);o.halo.setTint(0x8890b0)})}
  if(type==='lights')text=`${this.lamps.filter(l=>l.lit).length} / 5`;
  if(type==='riddle')text=`${this.count} / 3`;
  if(type==='hotcold'){
   const d=dist(...this.secret);text=`${this.count} / 3 · ${d<150?'Panas!':d<350?'Hangat':'Dingin'}`;
   if(d<50){Sound.chime(784,1047);this.sc.makeGlow(...this.secret,0xffd98a,2,1).setDepth(2000);const g=this.sc.add.image(...this.secret,'fox').setDepth(2000);this.sc.time.delayedCall(900,()=>g.destroy());if(++this.count===3)return this.win();this.hide()}
  }
  if(type==='still'){
   const o=this.nodes.find(o=>dist(o.x,o.y)<45),stop=p.body.velocity.length()<1;
   this.t=o&&stop?this.t+dt:0;o?.halo.setScale(1+this.t);text=`${this.count} / 4`+(this.t?` · ${Math.ceil(3-this.t)}`:'');
   if(this.t>=3){this.remove(o);this.t=0;Sound.chime(784);if(++this.count===4)return this.win()}
  }
  if(type==='chase'){
   const o=this.nodes[0];text=`${this.count} / 5`;
   if(o&&dist(o.x,o.y)<170){const a=Math.atan2(o.y-py,o.x-px),C=Phaser.Math.Clamp;this.move(o,C(o.x+Math.cos(a)*140*dt,180,1420),C(o.y+Math.sin(a)*140*dt,180,1020))}
  }
  if(type==='finale')text=`${this.count} / 11`;
  this.info(`Bab ${this.n} · ${text}`);
  if(type!=='still')for(const o of [...this.nodes]){
   const inside=dist(o.x,o.y)<45,entered=inside&&!o.in;o.in=inside;
   if(entered&&this.on&&!UI.lines)this.touch(o);
  }
 }
}
