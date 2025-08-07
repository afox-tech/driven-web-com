'use client';

import { PortableText } from '@portabletext/react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { FC } from 'react';
import { HomeEpisodesCarousel } from '../home-episodes-carousel';

import { bgAnim, descriptionAnim, logoAnim } from './animations';

import Image from 'next/image';
import styles from './styles.module.css';
import { FeaturedShowProps } from './types';
export const FeaturedShowComponent: FC<FeaturedShowProps> = ({ data }) => {
    const { backgroundImage, show, description } = data;

    return (
        <section className={styles.featuredShowSection}>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={bgAnim}
                className={styles.backgroundImage}
                style={{ backgroundImage: `url(${backgroundImage.url})` }}
            />
            <div className={styles.logoRow}>
                <motion.div
                    initial="initial"
                    whileInView="inView"
                    variants={logoAnim}
                    className={styles.logo}
                >
                    <Link href={`/show/${show.slug}`}>
                        {show.logo?.url && (
                            <Image
                                src={show.logo.url}
                                alt="Featured Show Logo"
                                fill
                                sizes="(max-width: 768px) 75vw, 35vw"
                            />
                        )}
                    </Link>
                </motion.div>
                <motion.div
                    initial="initial"
                    whileInView="inView"
                    variants={descriptionAnim}
                    className={styles.descriptionContainer}
                >
                    <PortableText value={description} />
                </motion.div>
            </div>
            <div className={styles.episodesContainer}>
                <HomeEpisodesCarousel data={show.episodes} />
            </div>
        </section>
    );
};
