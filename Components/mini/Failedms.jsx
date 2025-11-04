import styles from './failed.module.css';

export default function Failed({txt}){
    return(
        <div className={styles.container}>
                <h4 className={styles.message}>{txt}</h4>
        </div>
    )
}