'use client';
import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { motion } from 'motion/react';
import Image from 'next/image';
import React from 'react';

import { imgAnim, textContAnim, textElemAnim } from './animations';
import styles from './styles.module.css';

import { CreatorHeroProps } from './types';

export const CreatorHero: React.FC<CreatorHeroProps> = ({ data }) => {
    const { name, image, bioLong } = data;
    const firstName = name.split(' ')[0];

    return (
        <div className={styles.creatorHero}>
            <motion.div
                variants={imgAnim}
                initial="initial"
                animate="inView"
                className={styles.imageContainer}
            >
                <Image
                    src={image?.url || ''}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    objectFit="cover"
                    className={styles.image}
                />
            </motion.div>
            <motion.div
                variants={textContAnim}
                initial="initial"
                animate="inView"
                className={styles.textContainer}
            >
                <motion.h5
                    variants={textElemAnim}
                    className={`eyebrow ${styles.title}`}
                >
                    CREATOR SPOTLIGHT
                </motion.h5>
                <motion.h1
                    variants={textElemAnim}
                    className={`super ${styles.name}`}
                >
                    {name}
                </motion.h1>
                <motion.p variants={textElemAnim} className={styles.bio}>
                    {bioLong}
                </motion.p>
                <DrivenButton
                    variants={textElemAnim}
                    buttonStyle={BUTTON_STYLES.PRIMARY}
                    text={`Follow ${firstName}`}
                    url={`/creator/${name}`}
                />
            </motion.div>
        </div>
    );
};
