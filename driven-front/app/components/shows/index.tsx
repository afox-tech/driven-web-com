'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { showAnim } from './animations';
import styles from './styles.module.css';
import { ShowsListProps } from './types';

export const Shows: React.FC<ShowsListProps> = ({ data }) => {
    if (!data) return null;
    return (
        <>
            {data.map((show) => (
                <motion.div
                    variants={showAnim}
                    initial="initial"
                    animate="inView"
                    key={show._id}
                    className={styles.showItem}
                >
                    {show.image && (
                        <div className={styles.imageContainer}>
                            <Link href={`/show/${show.slug.current}`}>
                                <Image
                                    src={show.thumb?.url || ''}
                                    alt={show.name || 'Episode image'}
                                    fill
                                    sizes="(max-width: 768px) 75vw, 35vw"
                                    className={styles.episodeImage}
                                />
                            </Link>
                        </div>
                    )}
                </motion.div>
            ))}
        </>
    );
};
