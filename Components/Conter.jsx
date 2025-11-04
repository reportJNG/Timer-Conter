"use client"
import { useEffect, useState } from 'react'
import styles from './Conter.module.css'
import Timedown from './Timedown'
import Failed from './mini/Failedms';
import Choose from './mini/Choose';
export default function Conter(){
    const [run,setRun]=useState(false);
    const [nano,setNano]=useState(0);
    const [seconds,setSeconds]=useState(0);
    const [minuts,setMinuts]=useState(0);
    const [hours,setHours]=useState(0);
    const [creating,setCreating]=useState(false);
    const [failure,setFailure]=useState(false);
    useEffect(()=>{
           let interval
        if(run){
         
            interval=setInterval(() => {
                if(nano<=0 && minuts<=0 && seconds<=0 &&hours<=0)setRun(false)
                 else{
                    if(nano>0){
                         setNano(prev=>prev-1);return;
                    }
                    if(nano===0 && seconds>0) {
                        setNano(99);
                        setSeconds(prev=>prev-1);
                    }
                    if(seconds<=0 && minuts>0){
                        setMinuts(prev=>prev-1)
                        setSeconds(60);
                    }
                    if(minuts<=0 && hours>0){
                        setMinuts(60);
                        setHours(prev=>prev-1)
                    }

                }
                    
            }, 10);
            
                
        }   
        
        return  ()=>clearInterval(interval)

    },[run,nano,seconds,minuts,hours])
    const onTap=()=>{
        if(nano>0 || seconds>0 || minuts>0 || hours>0){
            setRun(true);
            setCreating(false);
        }
        else{
            setFailure(true);
            setCreating(false);
            setTimeout(()=>{setFailure(false)},3000);
        }
    }
    const clear=()=>{
        setRun(false);
        setCreating(false);
        setNano(0);
        setSeconds(0);
        setMinuts(0);
        setHours(0);
    }
    return(
        <div className={styles.container}>
            
            <div className={styles.timecomp}><Timedown sec={seconds} min={minuts} hour={hours} nano={nano}/></div>
            <div className={styles.buttonbox}>
                <button onClick={()=>setCreating(true)} className={styles.btnstart}>Create</button>
                
                <button onClick={()=>{run ? setRun(!run):setRun(!run)}}className={styles.btnpause}>{run ?  'Pause': 'Un-Pause'}</button>
                  <button onClick={clear}className={styles.btnpause}>Clear</button>
            </div>
            {creating && <Choose setNano={setNano} setHours={setHours} setMinuts={setMinuts} setSeconds={setSeconds} onTap={onTap} onCanle={()=>setCreating(false)} nano={nano} seconds={seconds} minuts={minuts} hours={hours}/>}
            {failure && <Failed txt={"Bad Inputs"}/>}
        </div>
    )
}



