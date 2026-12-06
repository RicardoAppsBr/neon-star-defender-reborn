export class Overdrive {
 constructor(){this.reset()}
 reset(){this.energy=0;this.phase='charging';this.remaining=0}
 gain(n){if(this.phase==='charging'&&Number.isFinite(n))this.energy=Math.max(0,Math.min(100,this.energy+n))}
 activate(){if(this.phase!=='charging'||this.energy!==100)return false;this.energy=0;this.phase='active';this.remaining=8;return true}
 tick(dt){if(!Number.isFinite(dt)||dt<=0)return;while(this.phase!=='charging'&&dt>0){if(dt+1e-9<this.remaining){this.remaining-=dt;break}dt=Math.max(0,dt-this.remaining);if(this.phase==='active'){this.phase='cooldown';this.remaining=5}else{this.phase='charging';this.remaining=0}}}
 get active(){return this.phase==='active'}
 get ready(){return this.phase==='charging'&&this.energy===100}
 get damage(){return this.active?1.5:1}
 get frequency(){return this.active?1.25:1}
 get speed(){return this.active?1.1:1}
}
