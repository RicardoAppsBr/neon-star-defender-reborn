export class Renderer {
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.quality='high';this.stars=Array.from({length:150},(_,i)=>({x:(i*73.17%100)/100,y:(i*39.71%100)/100,s:1+i%3}));}
 resize(w,h){let d=Math.min(this.quality==='low'?1:2,globalThis.devicePixelRatio||1),r=this.canvas.getBoundingClientRect();this.canvas.width=Math.max(1,Math.round(r.width*d));this.canvas.height=Math.max(1,Math.round(r.height*d));this.ctx.setTransform(this.canvas.width/w,0,0,this.canvas.height/h,0,0);this.bg=this.ctx.createLinearGradient(0,0,w,h);this.bg.addColorStop(0,'#04091c');this.bg.addColorStop(.5,'#21143b');this.bg.addColorStop(1,'#061322');}
 draw(g){const c=this.ctx,w=g.w,h=g.h,low=this.quality==='low';c.fillStyle=this.bg;c.fillRect(0,0,w,h);
 if(!low){for(let i=0;i<3;i++){let x=w*(.2+i*.31),y=(h*(.15+i*.28)+g.time*3)%h,r=h*.28;let n=c.createRadialGradient(x,y,0,x,y,r);n.addColorStop(0,i%2?'#773bc333':'#137a9c33');n.addColorStop(1,'#00000000');c.fillStyle=n;c.fillRect(x-r,y-r,r*2,r*2);}}
 for(let s of this.stars.slice(0,low?75:150)){c.fillStyle=['','#34476e','#7895b8','#d4f5ff'][s.s];c.fillRect(s.x*w,(s.y*h+g.time*s.s*s.s*8)%h,s.s,s.s*(s.s===3?2:1));}
 const poly=(pts,fill,stroke)=>{c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke();}};
 for(let e of g.enemies){c.save();c.translate(e.x,e.y);c.scale(e.r/15,e.r/15);let shape=e.kind==='Titan'?[[-16,-10],[-9,-16],[9,-16],[16,-10],[13,10],[0,17],[-13,10]]:e.kind==='Striker'?[[-19,-12],[-7,-7],[0,-15],[7,-7],[19,-12],[10,13],[0,8],[-10,13]]:[[-16,-10],[0,-4],[16,-10],[8,11],[0,16],[-8,11]];poly(shape,e.hit?'#ffffff':'#18243c',e.color);poly([[-7,-6],[7,-6],[4,8],[-4,8]],e.color);c.fillStyle='#eafaff';c.fillRect(-3,0,6,3);c.fillStyle='#101728';c.fillRect(-13,-22,26,3);c.fillStyle=e.color;c.fillRect(-13,-22,26*e.hp/e.maxHp,3);c.restore();}
 for(let b of g.shots){c.fillStyle='#2ad9ff';c.fillRect(b.x-3,b.y-12,6,19);c.fillStyle='#fff';c.fillRect(b.x-1,b.y-10,2,14);}
 for(let b of g.hostile){c.fillStyle=b.color||'#ffbd66';c.beginPath();c.arc(b.x,b.y,b.r,0,Math.PI*2);c.fill();c.fillStyle='#fff0c8';c.fillRect(b.x-1,b.y-1,2,2);}
 for(let p of g.pool.items)if(p.life>0){c.globalAlpha=p.life/.45;c.fillStyle=p.color||'#ffcf78';c.fillRect(p.x,p.y,3,3);}c.globalAlpha=1;
 let p=g.player;c.save();c.translate(p.x,p.y);if(p.inv>0)c.globalAlpha=.45+.55*Math.abs(Math.sin(g.time*20));let flame=12+Math.sin(g.time*40)*5;for(let x of [-10,10])poly([[x-4,13],[x+4,13],[x,18+flame]],'#67e8f9');poly([[0,-27],[8,-9],[24,16],[10,12],[0,20],[-10,12],[-24,16],[-8,-9]],'#a8bed8','#70faff');poly([[0,-23],[6,3],[0,12],[-6,3]],'#142b50');poly([[-8,-4],[-20,13],[-10,9]],'#277baf');poly([[8,-4],[20,13],[10,9]],'#277baf');poly([[0,-15],[4,-4],[0,1],[-4,-4]],'#d7ffff');c.restore();
 if(g.flash>0){c.fillStyle='rgba(255,50,80,'+(g.flash*.8)+')';c.fillRect(0,0,w,h);}
 }
}
