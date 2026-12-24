export class AudioFX{
 start(){if(!this.ctx){try{this.ctx=new (window.AudioContext||window.webkitAudioContext)();}catch{return;}}if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{});}
 tone(freq=440,dur=.12,vol=.15,type='sine'){if(!this.ctx)return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(Math.max(.001,vol),c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+dur);}
 ambience(dt,s,active){if(!active||!this.ctx)return;this.tick=(this.tick||0)+dt;if(this.tick<2.8)return;this.tick=0;const v=s.settings.amb/100;if(v)this.tone(s.weather==='Rain'?180:920,.18,.025*v,'triangle');const m=s.settings.music/100;if(m){const notes=[261.6,329.6,392,329.6,293.7,349.2,440,392];this.tone(notes[(this.note||0)%notes.length],1.1,.07*m,'sine');this.note=(this.note||0)+1;}}
 effect(kind,s){const v=s.settings.fx/100;if(!v)return;if(kind==='reward'){[520,660,880].forEach((f,i)=>setTimeout(()=>this.tone(f,.22,.12*v),i*90));}else if(kind==='bell'){this.tone(1050,.3,.18*v);}else this.tone(390,.08,.1*v);}
}
