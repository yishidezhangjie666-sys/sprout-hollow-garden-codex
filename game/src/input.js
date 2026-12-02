(()=>{
const {bedRect,toolRects} = globalThis.Sprout.render;
const {tendBed,refillCan,buySeeds,endDay,nextDay,createGarden} = globalThis.Sprout.garden;
function attachControls(canvas,getState,setState,onAction){
 function confirm(){const s=getState();if(s.screen==='title'){s.screen='play';s.day=1;s.time=0;s.message='Welcome home. Pick a seed and click an empty bed.';}else if(s.screen==='day')nextDay(s);else if(s.screen==='end'){const next=createGarden();next.screen='play';setState(next);}}
 function inside(p,r){return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;}
 canvas.addEventListener('pointerdown',event=>{const bounds=canvas.getBoundingClientRect(),p={x:(event.clientX-bounds.left)*1280/bounds.width,y:(event.clientY-bounds.top)*800/bounds.height};const s=getState();if(s.screen!=='play'){if(inside(p,{x:193,y:245,w:582,h:363}))confirm();onAction();return;}for(let i=0;i<12;i++)if(inside(p,bedRect(i))){tendBed(s,i);onAction();return;}for(const r of toolRects)if(inside(p,r))s.tool=r.tool;
 if(inside(p,{x:35,y:595,w:220,h:85}))refillCan(s);
 for(let i=0;i<4;i++)if(inside(p,{x:981,y:96+i*76,w:256,h:67})){s.selected=i;s.tool='plant';if(p.x>1170&&p.y>96+i*76+39)buySeeds(s,i);}
 if(inside(p,{x:981,y:663,w:256,h:42}))endDay(s);onAction();canvas.focus();});
 window.addEventListener('keydown',e=>{const s=getState();if(!['Enter',' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','1','2','3','4','w','h','x','r','e','p'].includes(e.key))return;e.preventDefault();if(e.repeat)return;if(s.screen!=='play'){if(e.key==='Enter'||e.key===' ')confirm();onAction();return;}if(/^[1-4]$/.test(e.key)){s.selected=Number(e.key)-1;s.tool='plant';}const tools={w:'water',h:'harvest',x:'weed',p:'plant'};if(tools[e.key])s.tool=tools[e.key];if(e.key==='r')refillCan(s);if(e.key==='e')endDay(s);if(e.key===' '||e.key==='Enter')tendBed(s,s.focus);const moves={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4};if(moves[e.key])s.focus=(s.focus+moves[e.key]+12)%12;onAction();});
}

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.input = {attachControls};
})();
