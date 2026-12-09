import React,{useEffect,useRef} from 'react';
export default function LandingScene({onOpen}){const ref=useRef<HTMLDivElement>(null);
const rebounds=useRef(new WeakMap<HTMLElement,Animation>());
function liftBubble(e:React.PointerEvent<HTMLElement>){rebounds.current.get(e.currentTarget)?.cancel()}
function settleBubble(e:React.PointerEvent<HTMLElement>){
 if(e.pointerType==='touch'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const element=e.currentTarget;rebounds.current.get(element)?.cancel();
 const animation=element.animate([
  {transform:'translateY(-3px) scale(1.09,1.08)',offset:0},
  {transform:'translateY(3px) scale(.93,1.065)',offset:.15},
  {transform:'translateY(-2px) scale(1.055,.955)',offset:.3},
  {transform:'translateY(1.5px) scale(.968,1.035)',offset:.45},
  {transform:'translateY(-1px) scale(1.025,.98)',offset:.59},
  {transform:'translateY(.7px) scale(.985,1.015)',offset:.72},
  {transform:'translateY(-.3px) scale(1.008,.993)',offset:.85},
  {transform:'translateY(0) scale(1)',offset:1}
 ],{duration:1500,easing:'ease-in-out'});
 rebounds.current.set(element,animation);
}
useEffect(()=>{const root=ref.current!;
const source='./assets/landing-scene.png';
const canvas=root.querySelector('canvas')!;
const ctx=canvas.getContext('2d',{alpha:false});
const button=root.querySelector('button')!;
const background=new Image();
const period=24;
const blinkTimes=[2.6,11.4,19.1];
let raf=0;let elapsed=0,previous=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function smooth(t){const p=Math.max(0,Math.min(1,t));return p*p*(3-2*p)}
function blinkAmount(time){
  let amount=0;
  for(const center of blinkTimes){const delta=time-center;
    if(delta>=-.105&&delta<0)amount=Math.max(amount,smooth((delta+.105)/.105));
    if(delta>=0&&delta<.145)amount=Math.max(amount,1-smooth(delta/.145));
  }
  return amount;
}
function drawBlink(amount){
if(amount<.001)return;
ctx.save();ctx.beginPath();ctx.moveTo(276,332);ctx.bezierCurveTo(295,327,322,331,332,344);ctx.lineTo(340,368);ctx.bezierCurveTo(314,364,291,358,276,332);ctx.closePath();ctx.clip();
const y=324+amount*53;
const skin=ctx.createLinearGradient(285,330,330,373);skin.addColorStop(0,'#f3e7dd');skin.addColorStop(.6,'#eddfd1');skin.addColorStop(1,'#e1cbb9');
ctx.fillStyle=skin;ctx.beginPath();ctx.moveTo(268,320);ctx.lineTo(346,320);ctx.lineTo(346,y+3);ctx.quadraticCurveTo(310,y-3,268,y-2);ctx.closePath();ctx.fill();
ctx.strokeStyle='#ad9282';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(268,y-2);ctx.quadraticCurveTo(310,y-3,346,y+3);ctx.stroke();ctx.restore();}

function drawSteam(time){
  ctx.save();ctx.beginPath();ctx.rect(1490,480,250,316);ctx.clip();
  const wave=time*Math.PI*2/8;
  // Soft overlapping puffs build a continuous translucent column of vapour.
  for(let i=0;i<64;i++){
    const age=(time/4.8+i/64)%1;
    const side=Math.sin(i*2.399963);
    const x=1600+side*(14+age*18)+Math.sin(age*7+wave+i*.37)*(4+age*12);
    const y=793-age*222;
    const radius=12+age*28;
    const opacity=Math.pow(Math.sin(Math.PI*age),.85)*.24;
    ctx.save();ctx.translate(x,y);ctx.scale(1,1.48);
    const cloud=ctx.createRadialGradient(0,0,0,0,0,radius);
    cloud.addColorStop(0,`rgba(255,251,242,${opacity})`);cloud.addColorStop(.46,`rgba(255,252,245,${opacity*.68})`);cloud.addColorStop(1,'rgba(255,253,248,0)');
    ctx.fillStyle=cloud;ctx.fillRect(-radius,-radius,radius*2,radius*2);ctx.restore();
  }
  ctx.restore();
}
function drawScene(seconds){const time=((seconds%period)+period)%period;ctx.drawImage(background,0,0,1672,941);drawBlink(blinkAmount(time));ctx.save();ctx.translate(-382,-144);drawSteam(time);ctx.restore()}
function updateButton(){button.textContent=paused?'Продолжить':'Пауза';button.setAttribute('aria-pressed',String(paused))}
function tick(stamp){if(previous&&!paused)elapsed+=Math.min(.1,(stamp-previous)/1000);previous=stamp;drawScene(elapsed);raf=requestAnimationFrame(tick)}
button.addEventListener('click',()=>{paused=!paused;updateButton()});
const visibility=()=>{previous=0};document.addEventListener('visibilitychange',visibility);
background.onload=()=>{canvas.style.opacity='1';root.querySelector('.loading').hidden=true;updateButton();raf=requestAnimationFrame(tick)};
background.onerror=()=>{root.querySelector('.loading').textContent='Не удалось открыть изображение.'};
background.src=source;

return()=>{cancelAnimationFrame(raf);background.onload=null;background.onerror=null;document.removeEventListener('visibilitychange',visibility)}},[]);return <div className="landing-direct"><div ref={ref} className="scene"><canvas width="1672" height="941" aria-label="Уютный стол с планшетом"/><div className="loading">Загрузка…</div><div className="controls"><button type="button" aria-pressed="false">Пауза</button></div><nav className="tablet-menu" aria-label="Открыть проект"><img src="./assets/start-tablet-clean.png" alt=""/><button onPointerEnter={liftBubble} onPointerLeave={settleBubble} type="button" aria-label="Прототип" onClick={onOpen}>Прототип</button><a onPointerEnter={liftBubble} onPointerLeave={settleBubble} aria-label="Figma" href="https://www.figma.com/design/o5JGDaMH5Lstb7aV72qh2H/?node-id=343-5642" target="_blank" rel="noopener noreferrer">Figma</a></nav></div></div>}