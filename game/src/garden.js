(()=>{
const {CROPS, DAY_SECONDS, salePrice, seasonOf} = globalThis.Sprout.crops;
function createGarden(){
  return {screen:'title',day:1,time:0,coins:24,earned:0,water:8,tool:'plant',selected:0,focus:0,seeds:[8,6,4,3],basket:[0,0,0,0],beds:Array.from({length:12},()=>({crop:null,progress:0,moisture:.65,weed:false,soil:1})),harvested:0,weeds:0,refills:0,dayEarned:0,dayHarvest:0,history:[],message:'A little care goes a long way.',feedback:[],gardener:{x:822,y:612},tick:0};
}
function notify(s,message){s.message=message;}
function plantSeed(s,index,type=s.selected){
  const b=s.beds[index];if(s.screen!=='play'||b.crop!==null)return false;
  if(b.weed){notify(s,'Pull this weed before planting.');return false;}
  if(s.seeds[type]<=0){notify(s,'Out of seeds. Buy a packet in the seed cabinet.');return false;}
  b.crop=type;b.progress=0;s.seeds[type]--;notify(s,`${CROPS[type].short} planted. Water it to keep it growing.`);return true;
}
function waterBed(s,index){const b=s.beds[index];if(s.screen!=='play')return false;if(!s.water){notify(s,'The can is empty. Visit the pond or press R.');return false;}if(b.moisture>.94){notify(s,'This bed already has plenty of water.');return false;}s.water--;b.moisture=1;notify(s,'A refreshing drink. Moist soil carries into tomorrow.');return true;}
function harvestCrop(s,index){const b=s.beds[index];if(s.screen!=='play'||b.crop===null||b.progress<1)return false;const type=b.crop,price=salePrice(CROPS[type],s.day);s.basket[type]++;s.coins+=price;s.earned+=price;s.dayEarned+=price;s.harvested++;s.dayHarvest++;b.crop=null;b.progress=0;b.soil=Math.max(.65,b.soil-.06);s.feedback.push({index,text:`+${price} coins`,life:2});notify(s,`${CROPS[type].short} sold for ${price} coins · one saved in your harvest ledger.`);return true;}
function pullWeed(s,index){const b=s.beds[index];if(s.screen!=='play'||!b.weed)return false;b.weed=false;b.soil=Math.min(1.2,b.soil+.12);s.weeds++;notify(s,'Weed pulled! Looser soil gives a little growth boost.');return true;}
function refillCan(s){if(s.screen!=='play')return false;s.water=8;s.refills++;s.gardener={x:180,y:641};notify(s,'Pond water, freshly filled. Eight drinks for the garden.');return true;}
function buySeeds(s,type){const c=CROPS[type];if(s.screen!=='play')return false;if(s.coins<c.cost*3){notify(s,'Save a few more coins for this packet.');return false;}s.coins-=c.cost*3;s.seeds[type]+=3;notify(s,`Three ${c.short.toLowerCase()} seeds added.`);return true;}
function endDay(s){if(s.screen!=='play')return;s.history.push({day:s.day,coins:s.dayEarned,harvest:s.dayHarvest});s.screen=s.day===9?'end':'day';notify(s,s.day===9?'Nine days of care. A hollow full of life.':'The garden rests. Roots and moisture will carry over.');}
function nextDay(s){if(s.screen!=='day')return;const old=seasonOf(s.day);s.day++;s.time=0;s.dayEarned=0;s.dayHarvest=0;s.screen='play';for(const b of s.beds)b.moisture=Math.max(0,b.moisture-.08);notify(s,old!==seasonOf(s.day)?'A new season! Check today’s double-price crops.':'A new morning. Your garden is just as you left it.');}
function advanceGarden(s,dt){if(s.screen!=='play')return;s.time+=dt;s.tick+=dt;for(let i=0;i<12;i++){const b=s.beds[i];if(b.crop!==null&&b.progress<1&&b.moisture>0)b.progress=Math.min(1,b.progress+dt/CROPS[b.crop].seconds*b.soil*(b.weed?.5:1));b.moisture=Math.max(0,b.moisture-dt*.009);if(Math.floor((s.time-dt)/23)<Math.floor(s.time/23)&&((i+s.day+Math.floor(s.time/23))%5===0))b.weed=true;}for(const f of s.feedback)f.life-=dt;s.feedback=s.feedback.filter(f=>f.life>0);if(s.time>=DAY_SECONDS)endDay(s);}
function tendBed(s,index){s.focus=index;s.gardener={x:100+(index%4)*214,y:302+Math.floor(index/4)*133};if(s.tool==='water')return waterBed(s,index);if(s.tool==='weed')return pullWeed(s,index);if(s.tool==='harvest')return harvestCrop(s,index);if(s.beds[index].progress>=1)return harvestCrop(s,index);return plantSeed(s,index);}

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.garden = {createGarden, notify, plantSeed, waterBed, harvestCrop, pullWeed, refillCan, buySeeds, endDay, nextDay, advanceGarden, tendBed};
})();
