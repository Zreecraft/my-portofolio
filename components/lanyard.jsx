'use client';
import {motion,useMotionValue,useSpring,useTransform,useReducedMotion} from 'motion/react';
import {useRef,useState} from 'react';
import {imagePath} from './projects';
export default function Lanyard(){
 const x=useMotionValue(0),y=useMotionValue(0);
 const sx=useSpring(x,{stiffness:93,damping:11,mass:1}),sy=useSpring(y,{stiffness:100,damping:13,mass:1});
 const rotate=useTransform(sx,[-130,130],[-16,16]);
 const rotateY=useTransform(sx,[-130,130],[22,-22]);
 const rotateX=useTransform(sy,[-90,100],[-13,13]);
 const strap=useTransform([sx,sy],([a,b])=>`M 200 -20 C 200 24, ${200+a*.38} 42, ${200+a} ${116+b}`);
 const reduce=useReducedMotion(),last=useRef({x:0,y:0});const [hasDragged,setHasDragged]=useState(false);
 const reset=()=>{x.set(0);y.set(0)};
 return <div className="lanyard-stage">
 <svg className="lanyard-strap" viewBox="0 0 400 460" aria-hidden="true" preserveAspectRatio="none"><motion.path d={strap} stroke="#111" strokeWidth="22" strokeLinecap="round" fill="none"/><motion.path d={strap} stroke="#545454" strokeWidth="16" fill="none"/><motion.path d={strap} stroke="#a2a2a2" strokeWidth="1.2" strokeDasharray="3 6" fill="none"/></svg>
 <motion.div className="id-card" style={{x:sx,y:sy,rotate,rotateY,rotateX}} initial={reduce?false:{opacity:0}} animate={{opacity:1}} transition={{delay:.25,duration:.85}} role="group" aria-label="Interactive identity card" onPointerDown={e=>{if(reduce)return;setHasDragged(true);last.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)){x.set(Math.max(-75,Math.min(75,x.get()+e.clientX-last.current.x)));y.set(Math.max(-25,Math.min(68,y.get()+e.clientY-last.current.y)));last.current={x:e.clientX,y:e.clientY}}}} onPointerUp={reset} onPointerCancel={reset} onLostPointerCapture={reset}>
 <div className="id-clip"/><div className="id-top"><span>Difka Fauzan</span><span>Portfolio</span></div>
 <div className="id-photo"><img draggable="false" src={imagePath(process.env.NEXT_PUBLIC_PORTRAIT||'Mukasaya.jpeg')} alt="Difka Fauzan"/></div>
 <div className="id-bottom"><strong>Difka Fauzan.</strong><span>Software Engineering<br/>UI/UX Design</span></div></motion.div>{!hasDragged&&<span className="lanyard-hint">Drag the card</span>}
 </div>
}
