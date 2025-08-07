import styles from './styles.module.css';

export const RelatedShowsTitle = () => {
    return (
        <div className={styles.showsTitle}>
            <h3>
                YOU MAY
                <br />
                <em>ALSO LIKE</em>
            </h3>
        </div>
    );
};
