
'use client'
import { useEffect, useState } from 'react';
import styles from './Timer.module.css'
import Timeup from './Timeup'
export default function Timer(){
    const [nano,setNano]=useState(0);
    const [seconds,setSeconds]=useState(0);
    const [minuts,setMinuts]=useState(0);
    const [hours,setHours]=useState(0);
    const [started,setStarted]=useState(false);


    useEffect(()=>{
        let interval
        if(started){
        interval = setInterval(() => {
        setNano(prev=>{
            if(prev>=99){
                setSeconds(prev=>prev+1);
                return 0
            }
            return prev+1
        });
        }, 10);}
        return ()=>clearInterval(interval);
    },[started])

    useEffect(()=>{
      if(seconds >= 60){
            setSeconds(0)
            setMinuts(m=>m+1)
        }
        if(minuts >= 60){
            setMinuts(0)
            setHours(h=>h+1)
        }
    },[seconds,minuts])
   
    const Reset=()=>{
        setHours(0)
        setNano(0)
        setMinuts(0)
        setSeconds(0)
    }
    
    return(
        <div className={styles.container}>
            
            <div className={styles.timecomp}><Timeup sec={seconds} min={minuts} hour={hours} nano={nano}/></div>
            <div className={styles.buttonbox}>
                <button onClick={()=>setStarted(true)} className={styles.btnstart}>Start</button>
                <button onClick={Reset}className={styles.btnreset}>Reset</button>
                <button onClick={()=>setStarted(false)}className={styles.btnpause}>Pause</button>
            </div>
        </div>
    )
}