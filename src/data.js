const WORLD={w:1600,h:1200,start:{x:800,y:950},fox:{x:800,y:760}};
const STARS=[
 {id:'s1',x:260,y:260,memory:'Dulu seseorang pernah membacakanmu cerita di bawah langit ini.'},
 {id:'s2',x:1370,y:230,memory:'Kamu berjanji akan kembali sebelum semua cahaya padam.'},
 {id:'s3',x:220,y:980,memory:'Sebuah tangan mungil menggenggam tanganmu. Ia tidak takut gelap.'},
 {id:'s4',x:1420,y:900,memory:'Kamu pernah menggambar rubah putih berekor emas.'},
 {id:'s5',x:800,y:250,memory:'Lumina adalah mimpi yang kamu ciptakan agar orang-orang tersayang tak terlupakan.',locked:true}
];
const STONES=[{id:'dawn',name:'biru',x:660,y:360,color:0x7ee8f2},{id:'dusk',name:'ungu',x:800,y:420,color:0xb9a7ff},{id:'night',name:'emas',x:940,y:360,color:0xffd98a}];
const ORDER=['dusk','night','dawn'];
const LINES={
 intro:['Kamu sudah bangun. Atau mungkin, akhirnya kamu benar-benar bermimpi.','Langit kehilangan bintangnya, Pengembara. Lima pecahan jatuh di padang ini.','Empat masih bersinar. Yang kelima tertidur di reruntuhan utara: bangunkan batu ungu, lalu emas, lalu biru.','Bawalah semuanya kepadaku, dan ingatlah mengapa dunia ini mengenal namamu.'],
 waiting:['Ungu, lalu emas, lalu biru. Reruntuhan menyimpan cahaya terakhir.'],
 done:['Lima cahaya. Kamu masih ingat jalannya.','Kamu tidak menemukan Lumina. Kamu yang menciptakannya, dulu sekali, untuk menjaga kenanganmu.','Akulah gambar pertamamu. Hutan mengingat apa yang terjadi selanjutnya.'],
 after:['Jalan ke Hutan Berbisik sudah terbuka. Mari kita lanjutkan perjalananmu.']
};
const AREAS=[['Padang yang Tertidur','Bunga bercahaya, reruntuhan, dan rubah yang sabar.'],['Hutan Berbisik','Pepohonan yang mengulang hal-hal yang kamu lupakan.'],['Pulau-Pulau Melayang','Jembatan yang menggantung di antara awan.'],['Samudra Kenangan','Momen yang hilang, hanyut di bawah ombak.'],['Cahaya Bintang Terakhir','Tempat mimpi ini bermula.']];
