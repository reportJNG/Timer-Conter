import styles from './Timeup.module.css'


export default function Timeup({sec,min,hour,nano}){

    return(
        <div className={styles.container}>
            <h1 className={styles.showtime}>{hour}<strong className={styles.dot}>:</strong>{min}<strong className={styles.dot}>:</strong>{sec}</h1><h5 className={styles.nanotime}><strong className={styles.dot}> :</strong>{nano}</h5>
        </div>
    )
}