(()=>{
const {CROPS,SEASONS,seasonOf,salePrice,growthStage,DAY_SECONDS} = globalThis.Sprout.crops;
const {roundRect: box,ellipse,label: text,drawCrop,drawGardener} = globalThis.Sprout.art;
const bedRect=i=>({x:48+(i%4)*220,y:224+Math.floor(i/4)*130,w:200,h:110});
const toolRects=['plant','water','harvest','weed'].map((tool,i)=>({tool,x:322+i*139,y:703,w:130,h:50}));
function drawGarden(canvas,s,hover=-1){const c=canvas.getContext('2d');c.clearRect(0,0,1280,800);c.fillStyle='#f5f1e6';c.fillRect(0,0,1280,800);
 // Hand-drawn paper and meadow, all art generated with canvas primitives.
 c.fillStyle='#edf0df';c.fillRect(26,187,910,493);for(let i=0;i<150;i++){const x=35+(i*137%885),y=194+(i*73%477);c.fillStyle=i%3?'#dce5cd':'#e3e9d5';c.fillRect(x,y,2,4);}
 text(c,'SPROUT HOLLOW',42,51,36,'#284d3f','serif');text(c,'A little garden. A whole season.',44,78,15,'#7b8a72');
 box(c,681,28,121,49,24,'#e8eddf');text(c,`DAY ${s.day} / 9`,742,59,17,'#44664e','sans-serif','center');box(c,814,28,122,49,24,'#f1dfaa');text(c,`${s.coins} coins`,875,59,19,'#745a27','sans-serif','center');
 box(c,30,102,906,71,15,'#fffdf5','#e1e2d1');for(let i=0;i<9;i++){const x=46+i*97,active=s.day===i+1,season=Math.floor(i/3);box(c,x,113,86,48,9,active?'#365c49':['#e9efdc','#f5ebcc','#efe1d6'][season]);text(c,SEASONS[season],x+43,131,11,active?'#dce8ce':'#78816a','sans-serif','center');text(c,String(i+1).padStart(2,'0'),x+43,151,18,active?'#fff6d5':'#49644b','sans-serif','center');}
 text(c,'THE KITCHEN GARDEN',47,207,12,'#6a805f');text(c,'12 beds · tend a little, grow a lot',916,207,12,'#6a805f','sans-serif','right');
 s.beds.forEach((b,i)=>{const r=bedRect(i),stage=growthStage(b);ellipse(c,r.x+102,r.y+104,98,12,'#9baa8930');box(c,r.x,r.y,r.w,r.h,13,'#a87d59',s.focus===i?'#f0c96c':hover===i?'#b8cc8b':'#917151');box(c,r.x+7,r.y+7,186,89,8,b.moisture>.4?'#755341':'#967153');for(let k=0;k<4;k++){c.strokeStyle=b.moisture>.4?'#684937':'#876147';c.lineWidth=2;c.beginPath();c.moveTo(r.x+20,r.y+24+k*19);c.lineTo(r.x+178,r.y+24+k*19);c.stroke();}
 if(b.crop!==null){for(const dx of [48,100,152])drawCrop(c,b.crop,b.progress,r.x+dx,r.y+57,.83);if(b.progress>=1){box(c,r.x+137,r.y-9,58,20,9,'#e8d68a');text(c,'READY',r.x+166,r.y+5,10,'#65552e','sans-serif','center');}}
 else{text(c,'+ plant a seed',r.x+100,r.y+54,14,'#e0c4a0','sans-serif','center');}
 if(b.weed){for(let j=0;j<3;j++){c.strokeStyle='#b6b878';c.lineWidth=3;c.beginPath();c.moveTo(r.x+174,r.y+80);c.lineTo(r.x+164+j*10,r.y+54-j%2*9);c.stroke();}text(c,'×',r.x+182,r.y+62,17,'#e6cf91');}
 box(c,r.x+13,r.y+97,45,5,2,'#655345');box(c,r.x+13,r.y+97,45*b.moisture,5,2,'#8dbfc0');text(c,b.crop===null?'RESTING':`${CROPS[b.crop].short.toUpperCase()} · ${stage.toUpperCase()}`,r.x+65,r.y+103,9,'#f5e4c6');
 });
 // Pond, stone path and potting bench.
 ellipse(c,119,634,82,35,'#b1c7b0');ellipse(c,119,629,73,28,'#80b5bb');ellipse(c,112,623,57,18,'#a1cbd0');for(let i=0;i<3;i++)ellipse(c,84+i*29,628+i%2*9,10,4,'#88a872');text(c,'POND · click to refill [R]',218,650,13,'#5b7d70');
 for(let i=0;i<8;i++)ellipse(c,470+i*52,639+(i%2)*5,18,8,'#d0d1bd');// Keep the gardener on the lower path, clear of every bed label.
 c.save();c.translate(s.gardener.x,665);c.scale(.65,.65);drawGardener(c,0,0);c.restore();
 text(c,`${s.water}/8`,49,715,24,'#456e72');text(c,'CAN',49,737,11,'#7c9187');for(let i=0;i<8;i++){box(c,112+i*20,707,13,30,5,i<s.water?'#87b6ba':'#dce2d7');}
 for(const r of toolRects){box(c,r.x,r.y,r.w,r.h,12,s.tool===r.tool?'#355c48':'#e7e9db');text(c,({plant:'① Plant',water:'W Water',harvest:'H Harvest',weed:'X Weed'})[r.tool],r.x+r.w/2,r.y+30,15,s.tool===r.tool?'#fff5d9':'#5c735e','sans-serif','center');}
 text(c,s.message,44,781,14,'#60765f');
 drawSidebar(c,s);
 // Float payouts inside the bed; clipping protects labels and READY tags.
 for(const f of s.feedback){const r=bedRect(f.index);c.save();c.beginPath();c.rect(r.x+10,r.y+20,r.w-20,65);c.clip();text(c,f.text,r.x+100,r.y+48-(2-Math.max(0,Math.min(2,f.life)))*9,20,'#f4d873','sans-serif','center');c.restore();}
 if(['title','day','end'].includes(s.screen))drawSummary(c,s);
}
function drawSidebar(c,s){box(c,960,20,298,760,20,'#e7ebdf');const x=981;text(c,'THE SEED CABINET',x,55,14,'#55755b');text(c,'Choose a crop · keys 1–4',x,79,12,'#7e8e76');
 CROPS.forEach((crop,i)=>{const y=96+i*76,bonus=crop.season===seasonOf(s.day);box(c,x,y,256,67,11,i===s.selected?'#fff9e8':'#f3f3e9',i===s.selected?'#c4ae70':null);drawCrop(c,i,1,x+29,y+38,.59);text(c,`${i+1}  ${crop.short}`,x+58,y+23,15);text(c,`${crop.seconds}s · ${salePrice(crop,s.day)} coins${bonus?' ×2':''}`,x+58,y+43,12,bonus?'#ac762c':'#819078');text(c,`${s.seeds[i]}`,x+231,y+24,20,'#617451','sans-serif','right');text(c,`+3 / ${crop.cost*3}c`,x+242,y+57,10,'#849075','sans-serif','right');});
 text(c,'HARVEST BASKET',x,428,14,'#55755b');CROPS.forEach((crop,i)=>{const bx=x+i*65;drawCrop(c,i,1,bx+25,465,.48);text(c,String(s.basket[i]).padStart(2,'0'),bx+25,495,19,'#6c7759','sans-serif','center');});text(c,'Sold at harvest · your season’s tally',x,520,11,'#7f8e76');
 box(c,x,539,256,64,12,'#d6dfc9');text(c,'TODAY’S MARKET',x+13,559,10,'#6b805c');text(c,`${SEASONS[seasonOf(s.day)]} favorites pay double`,x+13,581,14,'#466441');
 const left=Math.max(0,Math.ceil(DAY_SECONDS-s.time));text(c,`Daylight  ${left}s  ·  Goal 300c`,x,630,13,'#647c60');box(c,x,642,256,6,3,'#cdd6c3');box(c,x,642,256*Math.max(0,1-s.time/DAY_SECONDS),6,3,'#b4a465');box(c,x,663,256,42,10,'#dfc792');text(c,'END DAY  [E]',x+128,690,14,'#625332','sans-serif','center');text(c,'Click beds to use your tool.',x,729,12,'#6f8267');text(c,'Arrows select · Space tends',x,750,12,'#6f8267');}
function drawSummary(c,s){c.fillStyle='#233f354d';c.fillRect(26,182,910,504);const final=s.screen==='end',title=s.screen==='title';box(c,193,245,582,363,22,'#fff9e9','#d7c18c');text(c,title?'WELCOME TO':final?'NINE DAYS OF CARE':'GARDEN JOURNAL',484,282,12,'#8f956e','sans-serif','center');text(c,title?'Sprout Hollow':final?'A season well tended':`Good evening, gardener`,484,330,36,'#355640','serif','center');
 if(title){text(c,'Turn twelve little beds into a thriving market garden.',484,369,16,'#718165','sans-serif','center');['1–4 choose seeds · click an empty bed to plant','W water · H harvest · X pull weeds · R refill at pond','Moisture and roots persist. Follow the seasonal market.','Earn 300 coins before the last autumn sunset.'].forEach((line,i)=>text(c,line,484,408+i*28,14,'#687b60','sans-serif','center'));}
 else{const total=final?s.earned:s.dayEarned;const count=final?s.harvested:s.dayHarvest;text(c,`${total} coins earned    ·    ${count} crops harvested`,484,377,21,'#9d773c','sans-serif','center');text(c,final?`${s.weeds} weeds cleared · ${s.coins>=300?'Market goal reached!':'Market goal: 300 coins'}`:'Your crops, soil and water will greet you tomorrow.',484,411,15,'#738466','sans-serif','center');if(final){s.history.forEach((d,i)=>{box(c,270+i*48,485-d.coins*.5,30,d.coins*.5,4,'#9fb38b');text(c,String(i+1),285+i*48,505,10,'#7b8766','sans-serif','center');});}else text(c,'Tip: plant slow crops before their season arrives.',484,463,15,'#8b916c','sans-serif','center');}
 box(c,315,540,338,44,12,'#365e49');text(c,title?'OPEN THE GARDEN  ·  ENTER':final?'GROW ANOTHER SEASON  ·  ENTER':'A NEW MORNING  ·  ENTER',484,568,14,'#fff4d5','sans-serif','center');}

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.render = {bedRect, toolRects, drawGarden};
})();
