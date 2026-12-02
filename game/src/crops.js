(()=>{
const CROPS = [
  {name:'Rose radish',short:'Radish',color:'#e87a91',leaf:'#497f54',seconds:18,price:8,cost:2,season:0},
  {name:'Sun tomato',short:'Tomato',color:'#ec7952',leaf:'#397a55',seconds:32,price:15,cost:3,season:1},
  {name:'Moon aubergine',short:'Aubergine',color:'#8d78b4',leaf:'#55835c',seconds:45,price:22,cost:4,season:2},
  {name:'Honey pumpkin',short:'Pumpkin',color:'#eab150',leaf:'#5b8053',seconds:62,price:32,cost:5,season:2}
];
const SEASONS=['Spring','Summer','Autumn'];
const DAY_SECONDS=95;
function seasonOf(day){return Math.min(2,Math.floor((day-1)/3));}
function salePrice(crop,day){return crop.price*(crop.season===seasonOf(day)?2:1);}
function growthStage(bed){return !bed.crop&&bed.crop!==0?'empty':bed.progress>=1?'ready':bed.progress<.18?'seed':bed.progress<.48?'sprout':'growing';}

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.crops = {CROPS, SEASONS, DAY_SECONDS, seasonOf, salePrice, growthStage};
})();
