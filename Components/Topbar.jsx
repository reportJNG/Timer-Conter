'use client'
import { useRouter } from 'next/navigation'
import styles from './Topbar.module.css'
import {FiWatch,FiClock} from 'react-icons/fi'

export default function Topbar(){
    const router=useRouter();
    return(
        <div className={styles.container}>
            <div className={styles.btnbox}>
                <button className={styles.btn1}  onClick={()=>router.push('/')}><FiWatch/>Stop Watch</button>
                <button className={styles.btn2} onClick={()=>router.push('/Conter')}><FiClock/>Timer</button>
            </div>
        </div>
    )
}