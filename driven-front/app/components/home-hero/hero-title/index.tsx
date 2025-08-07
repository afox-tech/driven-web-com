'use client';
import { MOBILE_BREAKPOINT } from '@/constants/media-queries';
import { PortableText } from '@portabletext/react';
import { FC } from 'react';
import { useMediaLayout } from 'use-media';
import styles from './styles.module.css';
import { HeroTitlePropsType } from './types';

export const HeroTitle: FC<HeroTitlePropsType> = ({ title }) => {
    const isDesktop = useMediaLayout(MOBILE_BREAKPOINT);

    if (isDesktop) {
        return (
            <>
                <div className={styles.titleRow}>
                    <PortableText value={title[0]} />
                    <PortableText value={title[1]} />
                </div>
                <div className={styles.titleRow}>
                    <PortableText value={title[2]} />
                </div>
            </>
        );
    }

    return <PortableText value={title} />;
};
