'use client';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { PortableText } from '@portabletext/react';
import { motion } from 'motion/react';
import { FC } from 'react';

import {
    bgAnim,
    buttonAnim,
    buttonContAnim,
    descriptionAnim,
    logoAnim,
} from './animations';

import { RightCaret } from '@/icons/right-caret';
import styles from './styles.module.css';
import { ShowHeroProps } from './types';

export const ShowHeroComponent: FC<ShowHeroProps> = ({
    image,
    name,
    description,
    watchLink,
    logo,
}) => {
    if (!image || !name || !description || !watchLink || !logo) return null;

    return (
        <section className={styles.showHeroSection}>
            <motion.div
                key={image.url}
                initial="initial"
                animate="inView"
                variants={bgAnim}
                className={styles.backgroundImage}
                style={{ backgroundImage: `url(${image.url})` }}
            />
            <div className={styles.gradientOverlay} />
            <div className={styles.centerContent}>
                <motion.div
                    initial="initial"
                    animate="inView"
                    variants={logoAnim}
                    className={styles.title}
                >
                    <h1 className="super">{name}</h1>
                </motion.div>
                <motion.div
                    initial="initial"
                    animate="inView"
                    variants={buttonContAnim}
                >
                    <DrivenButton
                        variants={buttonAnim}
                        text={watchLink.text}
                        url={watchLink.url}
                        buttonStyle={BUTTON_STYLES.PRIMARY}
                        icon={<RightCaret />}
                        split
                    />
                </motion.div>
                <motion.div
                    initial="initial"
                    animate="inView"
                    variants={descriptionAnim}
                    className={styles.bodySmall}
                >
                    <PortableText value={description} />
                </motion.div>
            </div>
        </section>
    );
};
