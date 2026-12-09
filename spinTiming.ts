export const SPIN_DURATION=3.4;
export const SPIN_DELAY=.35;
export const SPIN_STEPS=25;

// One velocity curve drives both audible ratchet ticks and card travel.
const SAMPLES=680;
function speed(t:number){
 const rate=t<.15?6+22*t/.15:t<.65?28:3+25*Math.pow((1-t)/.35,1.4);
 const settle=Math.min(1,(1-t)/(.15/SPIN_DURATION));
 return rate*settle;
}
const cumulative=[0];
for(let i=1;i<=SAMPLES;i++){
 cumulative.push(cumulative[i-1]+(speed((i-1)/SAMPLES)+speed(i/SAMPLES))*.5*SPIN_DURATION/SAMPLES);
}
const total=cumulative[SAMPLES];

export function spinPosition(phase:number){
 const index=Math.max(0,Math.min(1,phase))*SAMPLES;
 const lo=Math.floor(index),hi=Math.min(SAMPLES,lo+1);
 return (cumulative[lo]+(cumulative[hi]-cumulative[lo])*(index-lo))/total*SPIN_STEPS;
}

export const SPIN_TICKS=Array.from({length:Math.floor(total)},(_,i)=>{
 const target=i+1;
 let lo=0,hi=SAMPLES;
 while(hi-lo>1){const mid=(lo+hi)>>1;if(cumulative[mid]<target)lo=mid;else hi=mid}
 const mix=(target-cumulative[lo])/(cumulative[hi]-cumulative[lo]);
 return {phase:(lo+mix)/SAMPLES,position:target/total*SPIN_STEPS};
});
