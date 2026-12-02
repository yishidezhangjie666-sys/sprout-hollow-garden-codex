(()=>{
const {createGarden,advanceGarden} = globalThis.Sprout.garden;
const {drawGarden} = globalThis.Sprout.render;
const {attachControls} = globalThis.Sprout.input;
const {stageScreenshot} = globalThis.Sprout.shots;
const canvas=document.getElementById('garden');
const shot=new URLSearchParams(location.search).get('shot');
let state=shot?stageScreenshot(shot):createGarden();
let frozen=Boolean(shot),last=performance.now();
const announce=()=>{document.getElementById('status').textContent=state.message;};
attachControls(canvas,()=>state,s=>{state=s;},()=>{frozen=false;announce();});
window.garden={get state(){return state;},shot(name){state=stageScreenshot(name);frozen=true;drawGarden(canvas,state);window.__shotReady=true;},advance(seconds){advanceGarden(state,seconds);drawGarden(canvas,state);}};
function frame(now){if(!frozen&&!document.hidden)advanceGarden(state,Math.min(.1,(now-last)/1000));last=now;drawGarden(canvas,state);requestAnimationFrame(frame);}
announce();drawGarden(canvas,state);requestAnimationFrame(()=>{window.__shotReady=true;requestAnimationFrame(frame);});

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.main = {};
})();
