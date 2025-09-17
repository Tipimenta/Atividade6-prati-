import React from 'react';
import styles from './SkeletonCard.module.css';

function SkeletonCard() {
    return (
        <div className={styles.skeletonCard} aria-label="Carregando produto...">
            <div className={`${styles.skeleton} ${styles.image}`}></div>
            <div className={styles.body}>
                <div className={`${styles.skeleton} ${styles.line}`}></div>
                <div className={`${styles.skeleton} ${styles.line} ${styles.lineMd}`}></div>
                <div className={`${styles.skeleton} ${styles.line} ${styles.lineSm}`} style={{ marginTop: '16px' }}></div>
                <div className={`${styles.skeleton} ${styles.button}`}></div>
            </div>
        </div>
    );
}

export default SkeletonCard;