import styles from './styles.module.css';

export const CreatorsTitle = ({ name }: { name: string }) => {
    const firstName = name.split(' ')[0];

    return (
        <div className={styles.showsTitle}>
            <h3>
                MORE LIKE
                <br />
                <em>{firstName}</em>
            </h3>
        </div>
    );
};
