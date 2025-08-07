'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import React from 'react';

import { episodeAnim } from './animations';
import styles from './styles.module.css';
import { EpisodesListProps } from './types';

export const Episodes: React.FC<EpisodesListProps> = ({ data }) => {
    return (
        <>
            {data.map((episode) => (
                <motion.div
                    variants={episodeAnim}
                    initial="initial"
                    animate="inView"
                    key={episode._key}
                    className={styles.episodeItem}
                >
                    {episode.image && (
                        <div className={styles.imageContainer}>
                            <Image
                                src={episode.image.url || ''}
                                alt={episode.title || 'Episode image'}
                                fill
                                sizes="(max-width: 768px) 75vw, 35vw"
                                className={styles.episodeImage}
                            />
                        </div>
                    )}
                    {episode.title && (
                        <p className={styles.episodeTitle}>{episode.title}</p>
                    )}
                    {episode.description && (
                        <p className={styles.episodeDescription}>
                            {episode.description}
                        </p>
                    )}
                </motion.div>
            ))}
        </>
    );
};
