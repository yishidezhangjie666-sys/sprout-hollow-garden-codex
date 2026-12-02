(()=>{
const {CROPS} = globalThis.Sprout.crops;
function roundRect(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=2;c.stroke();}}
function ellipse(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
function label(c,text,x,y,size=16,color='#294c40',font='sans-serif',align='left'){c.fillStyle=color;c.font=`${font==='serif'?'':'600 '}${size}px ${font}`;c.textAlign=align;c.fillText(text,x,y);}
function leaf(c,x,y,angle,size,color){c.save();c.translate(x,y);c.rotate(angle);ellipse(c,0,-size/2,size*.34,size*.7,color);c.restore();}
function drawCrop(c,type,progress,x,y,scale=1){const crop=CROPS[type];c.save();c.translate(x,y);c.scale(scale,scale);if(progress<.18){ellipse(c,0,0,5,3,'#e0bd84');c.strokeStyle='#5c3f31';c.beginPath();c.moveTo(-3,-1);c.lineTo(2,1);c.stroke();c.restore();return;}
 const size=progress<.48?16:progress<1?28:35;
 c.strokeStyle=crop.leaf;c.lineWidth=4;c.beginPath();c.moveTo(0,5);c.quadraticCurveTo(-4,-10,0,-size);c.stroke();
 for(let j=0;j<4;j++)leaf(c,(j%2?1:-1)*4,-8-j*5,(j%2?1:-1)*.85,10+size*.2,crop.leaf);
 if(progress>=.48){const ripe=progress>=1;const color=ripe?crop.color:['#b7b77c','#90ad69','#a29caa','#b6b76b'][type];
 if(type===0){ellipse(c,0,0,size*.37,size*.43,color);c.fillStyle='#fff0dd';c.beginPath();c.moveTo(-5,8);c.lineTo(0,21);c.lineTo(6,8);c.fill();}
 if(type===1){for(const [dx,dy]of [[-14,-8],[12,-17],[2,3]]){ellipse(c,dx,dy,size*.29,size*.29,color);leaf(c,dx,dy-8,.9,5,'#437d4d');ellipse(c,dx-3,dy-3,2,2,'#fff0bf');}}
 if(type===2){for(const dx of [-11,11]){ellipse(c,dx,-1,size*.25,size*.48,color);leaf(c,dx,-15,dx*.03,8,crop.leaf);ellipse(c,dx-3,-3,2,8,'#c1abd5');}}
 if(type===3){ellipse(c,0,2,size*.68,size*.48,color);ellipse(c,-12,2,size*.23,size*.43,ripe?'#d8953e':'#9ea85c');ellipse(c,12,2,size*.23,size*.43,ripe?'#f1bd5e':'#bdc578');ellipse(c,0,2,size*.23,size*.46,color);}
 }c.restore();}
function drawGardener(c,x,y){c.save();c.translate(x,y);ellipse(c,0,26,30,9,'#344c3d28');roundRect(c,-16,0,12,28,5,'#384a46');roundRect(c,5,0,12,28,5,'#384a46');roundRect(c,-22,-39,43,49,12,'#cc7860');roundRect(c,-13,-23,25,31,5,'#8eaa91');ellipse(c,0,-53,18,21,'#e7b48b');ellipse(c,0,-68,35,9,'#dfbc76');roundRect(c,-20,-91,40,26,11,'#e7cc8d');c.fillStyle='#739477';c.fillRect(-20,-72,40,5);ellipse(c,6,-53,2,2,'#34483d');roundRect(c,12,-27,31,12,6,'#e7b48b');roundRect(c,28,-18,34,28,7,'#739da4','#477680');c.strokeStyle='#477680';c.lineWidth=5;c.beginPath();c.arc(42,-21,12,Math.PI,0);c.stroke();c.fillStyle='#739da4';c.beginPath();c.moveTo(60,-10);c.lineTo(78,-25);c.lineTo(84,-19);c.lineTo(61,4);c.fill();ellipse(c,82,-23,9,4,'#a3c2c1');for(let i=0;i<4;i++)ellipse(c,84+i*5,-10+i*6,2,4,'#b7e1e1');c.restore();}

globalThis.Sprout = globalThis.Sprout || {};
globalThis.Sprout.art = {roundRect, ellipse, label, drawCrop, drawGardener};
})();
