'use client';

import React, { FC } from 'react';
import { motion } from 'motion/react';
import { DrivenButton } from '@/components/button';

import styles from './styles.module.css';
import { ImageTextProps } from './types';
import { bgAnim, titleAnim, buttonAnim, buttonContAnim } from './animations';

export const ImageText: FC<ImageTextProps> = ({ image, title, link }) => {
    return (
        <motion.div
            initial="initial"
            whileInView="inView"
            variants={bgAnim}
            className={styles.backgroundImage}
            style={{ backgroundImage: `url(${image.url})` }}
        >
            <div className={styles.contentDiv}>
                {title && (
                    <motion.h2
                        initial="initial"
                        whileInView="inView"
                        variants={titleAnim}
                        className={styles.footerTitle}
                    >
                        {title}
                    </motion.h2>
                )}
                {link && (
                    <motion.div variants={buttonContAnim}>
                        <DrivenButton
                            variants={buttonAnim}
                            text={link.text}
                            url={link.url}
                            buttonStyle="PRIMARY"
                        />
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};
