'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import React from 'react';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { creatorAnim } from './animations';
import styles from './styles.module.css';
import { CreatorListProps } from './types';

export const Creators: React.FC<CreatorListProps> = ({ data }) => {
    if (!data) return null;
    return (
        <>
            {data.map((creator) => (
                <motion.div
                    variants={creatorAnim}
                    initial="initial"
                    animate="inView"
                    key={creator._id}
                    className={styles.creatorItem}
                >
                    {creator.thumb && (
                        <div className={styles.imageContainer}>
                            <Image
                                src={creator.thumb?.url || ''}
                                alt={creator.name || 'Episode image'}
                                fill
                                sizes="(max-width: 768px) 75vw, 35vw"
                                className={styles.episodeImage}
                            />
                        </div>
                    )}
                    <p>{creator.name}</p>
                    <DrivenButton
                        text="View Profile"
                        buttonStyle={BUTTON_STYLES.TEXT}
                        url={`/creator/${creator.slug.current}`}
                    />
                </motion.div>
            ))}
        </>
    );
};
