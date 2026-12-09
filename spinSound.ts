import {SPIN_DURATION,SPIN_DELAY,SPIN_TICKS} from './spinTiming';

let audioContext:AudioContext|undefined;

/** Local, synthesized mechanical sound. It starts only from the Spin button. */
export function playSpinSound(){
 const AudioEngine=window.AudioContext;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=reduced ? 0.15 : SPIN_DURATION;
 const fallbackStart=performance.now()/1000+SPIN_DELAY;
 const fallbackPhase=()=>(performance.now()/1000-fallbackStart)/duration;
 if(!AudioEngine)return {stop:()=>{},phase:fallbackPhase};
 const audio=audioContext??=new AudioEngine();
 void audio.resume();
 const master=audio.createGain();
 master.gain.value=.20;
 master.connect(audio.destination);
 const sources:AudioScheduledSourceNode[]=[];
 const start=audio.currentTime+.01;
 const rotationStart=start+SPIN_DELAY-.01;
 const stop=rotationStart+duration;
 const sampleRate=audio.sampleRate;
 const noise=audio.createBuffer(1,Math.ceil(sampleRate*.035),sampleRate);
 const samples=noise.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*Math.exp(-i/(sampleRate*.004));

 function click(time:number,strength:number,pitch:number){
  const sound=audio.createBufferSource();sound.buffer=noise;
  const filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=pitch;filter.Q.value=.7;
  const gain=audio.createGain();gain.gain.value=strength;
  sound.connect(filter);filter.connect(gain);gain.connect(master);
  sound.start(time);sources.push(sound);
  sound.onended=()=>{sound.disconnect();filter.disconnect();gain.disconnect()};
 }
 click(start,.65,650);
 if(!reduced)for(const tick of SPIN_TICKS){
  click(rotationStart+tick.phase*duration,.27,900+728*(1-Math.max(0,tick.phase-.65)/.35));
 }
 click(stop,.8,480);
 const hum=audio.createOscillator();hum.type='triangle';
 hum.frequency.setValueAtTime(70,rotationStart);
 hum.frequency.linearRampToValueAtTime(125,rotationStart+duration*.15);
 hum.frequency.setValueAtTime(125,rotationStart+duration*.65);
 hum.frequency.exponentialRampToValueAtTime(45,stop);
 const humGain=audio.createGain();humGain.gain.setValueAtTime(0,rotationStart);
 humGain.gain.linearRampToValueAtTime(.055,rotationStart+duration*.06);
 humGain.gain.setValueAtTime(.055,rotationStart+duration*.79);
 humGain.gain.linearRampToValueAtTime(0,stop);
 hum.connect(humGain);humGain.connect(master);hum.start(rotationStart);hum.stop(stop);
 sources.push(hum);
 hum.onended=()=>{hum.disconnect();humGain.disconnect()};
 let stopped=false;
 const stopPlayback=()=>{
  if(stopped)return;
  stopped=true;
  master.gain.setTargetAtTime(0,audio.currentTime,.015);
  for(const source of sources){try{source.stop(audio.currentTime+.06)}catch{}}
  window.setTimeout(()=>master.disconnect(),100);
 };
 return {stop:stopPlayback,phase:()=>{
  if(audio.state!=='running')return fallbackPhase();
  // Follow audio at the speakers, compensating for device output buffering.
  const stamp=audio.getOutputTimestamp?.();
  const heard=stamp?.contextTime&&stamp.performanceTime
   ?stamp.contextTime+(performance.now()-stamp.performanceTime)/1000
   :audio.currentTime-audio.baseLatency-(audio.outputLatency||0);
  return (heard-rotationStart)/duration;
 }};
}
