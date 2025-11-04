import styles from './Choose.module.css';
import { FiX } from 'react-icons/fi';
export default function Choose({setNano,setHours,setMinuts,setSeconds,onTap,onCanle,nano,seconds,minuts,hours}){

    return(
        <div className={styles.container}>
            <FiX onClick={onCanle}/>
            <h3 className={styles.title}>Set Timer</h3>

            <div className={styles.box}>
                <input type="number" required onChange={(e)=>setHours(e.target.value)} value={hours}/>
                <input type="number" required onChange={(e)=>setMinuts(e.target.value)} value={minuts}/>
                <input type="number" required onChange={(e)=>setSeconds(e.target.value)} value={seconds}/>
                <input type="number" required onChange={(e)=>setNano(e.target.value)} value={nano}/>
            </div>
            <div className={styles.btn}>
                <button className={styles.btnstart} onClick={onTap}>Start</button>
                <button className={styles.btncancle} onClick={onCanle}>Cancle</button>
            </div>
        </div>
    )
}