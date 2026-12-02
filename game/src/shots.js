(()=>{
const {createGarden} = globalThis.Sprout.garden;
function stageScreenshot(name){const s=createGarden();s.screen='play';s.day=4;s.time=38;s.coins=146;s.earned=122;s.basket=[5,3,1,0];s.harvested=9;s.dayEarned=60;s.dayHarvest=3;s.water=5;s.tool='water';s.selected=1;s.focus=6;
 const types=[0,1,2,3,1,0,3,2,0,2,1,3];const progress=[1,.66,.08,.42,.24,1,.72,.18,.55,.89,1,.04];
 s.beds.forEach((b,i)=>Object.assign(b,{crop:types[i],progress:progress[i],moisture:[.8,.6,.9,.3][i%4],weed:i===3||i===9,soil:1}));
 s.message='Summer sunshine · Sun tomatoes sell for 30 coins today!';s.gardener={x:802,y:573};
 if(name==='start'||name==='title'){s.screen='title';s.day=1;s.coins=24;s.message='Nine days. Twelve beds. A season of possibilities.';}
 if(name==='harvest'){s.day=7;s.coins=328;s.earned=304;s.basket=[8,7,4,3];s.harvested=22;s.dayEarned=108;s.dayHarvest=5;s.tool='harvest';s.beds[5].crop=null;s.feedback=[{index:5,text:'+8 coins',life:2}];s.message='Autumn’s bounty · Aubergines & pumpkins earn double!';}
 if(name==='end'){s.screen='end';s.day=9;s.coins=486;s.earned=552;s.basket=[12,9,7,6];s.harvested=34;s.weeds=17;s.history=Array.from({length:9},(_,i)=>({day:i+1,coins:[16,32,48,60,90,60,88,64,94][i],harvest:3+i%3}));}
 return s;
}

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.shots = {stageScreenshot};
})();
