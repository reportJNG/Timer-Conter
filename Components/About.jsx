'use client'
import styles from './About.module.css'
import {FiInstagram,FiGithub} from 'react-icons/fi'
export default function About(){
    return(
        <div className={styles.container}>
                <h3>By Hamza Dev</h3>
                        <div className={styles.btnbox}>
                        <button onClick={()=>window.open('https://www.instagram.com/re_hamza_0/')}><FiInstagram/></button>
                        <button onClick={()=>window.open('https://github.com/reportJNG')}><FiGithub/></button>
                        </div>
        </div>
    )
}