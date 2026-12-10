'use client';
import {motion,useMotionValue,useSpring,useTransform,useReducedMotion} from 'motion/react';
import {useRef} from 'react';
import {imagePath} from './projects';
export default function Lanyard(){
 const x=useMotionValue(0), y=useMotionValue(0), sx=useSpring(x,{stiffness:115,damping:12}),sy=useSpring(y,{stiffness:115,damping:12});
 const rot=useTransform(sx,[-150,150],[-19,19]);
 const strap=useTransform([sx,sy],([a,b])=>`M 180 -24 C 180 45, ${180+Number(a)*.8} 60, ${180+Number(a)} ${112+Number(b)}`);
 const reduce=useReducedMotion();
 const last=useRef({x:0,y:0});
 return <div className="lanyard"><div className="lanyard-orbit"/><div className="lanyard-cross">+</div><div className="lanyard-cross second">+</div>
 <svg className="strap" viewBox="0 0 360 450" aria-hidden="true"><motion.path d={strap} stroke="#050608" strokeWidth="19" fill="none"/><motion.path d={strap} stroke="#a8ee80" strokeWidth="11" fill="none"/><motion.path d={strap} stroke="#355536" strokeWidth="1" strokeDasharray="5 6" fill="none"/></svg>
 <motion.div className="badge-card" style={{x:sx,y:sy,rotate:rot}} initial={reduce?false:{opacity:0}} animate={{opacity:1}} transition={{duration:.7}} onPointerDown={e=>{if(reduce)return;last.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)){x.set(Math.max(-95,Math.min(95,x.get()+e.clientX-last.current.x)));y.set(Math.max(-30,Math.min(85,y.get()+e.clientY-last.current.y)));last.current={x:e.clientX,y:e.clientY};}}} onPointerUp={()=>{x.set(0);y.set(0)}} onPointerCancel={()=>{x.set(0);y.set(0)}} onLostPointerCapture={()=>{x.set(0);y.set(0)}}>
 <div className="badge-clip"/><div className="badge-top"><span>DF / ACCESS</span><span>01</span></div><div className="badge-photo"><img src={imagePath('Mukasaya.jpeg')} alt="Difka Fauzan"/><span>ENGINEERING<br/>+ DESIGN</span></div><div className="badge-bottom"><strong>DIFKA<br/>FAUZAN.</strong><div className="barcode" aria-hidden="true"/></div></motion.div>
 <span className="drag-label">↳ DRAG THE BADGE</span></div>
}
