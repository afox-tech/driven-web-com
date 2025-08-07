'use client';
import styles from './styles.module.css';
import { useMediaLayout } from 'use-media';
import { MOBILE_BREAKPOINT } from '@/constants/media-queries';

export const ShowsTitle = ({ name }: { name: string }) => {
    const isDesktop = useMediaLayout(MOBILE_BREAKPOINT);

    const firstName = name.split(' ')[0];

    if (!isDesktop) {
        return (
            <div className={styles.showsTitle}>
                <h3>
                    WATCH
                    <br />
                    {firstName}
                    <br />
                    <em>ON DRIVEN</em>
                </h3>
            </div>
        );
    }

    return (
        <div className={styles.showsTitle}>
            <h3>
                WATCH {firstName}
                <br />
                <em>ON DRIVEN</em>
            </h3>
        </div>
    );
};
