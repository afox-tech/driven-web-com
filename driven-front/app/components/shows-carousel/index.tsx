'use client';

import { Shows } from '@/components/shows';
import { useCarousel } from '@/hooks/use-carousel';
import { motion } from 'motion/react';
import React from 'react';
import { CarouselButtons } from '../carousel-buttons';
import styles from './styles.module.css';
import { ShowsProps } from './types';

export const ShowsCarousel: React.FC<ShowsProps> = ({ title, shows }) => {
    const {
        containerRef,
        carouselIndex,
        maxIndex,
        handlePrev,
        handleNext,
        controls,
        carouselActive,
    } = useCarousel(shows || []);

    return (
        <div className={styles.creatorShowsContainer}>
            <div className={styles.border} />
            <div className={styles.titleRow}>
                {title}
                <div className={styles.buttons}>
                    {carouselActive && (
                        <CarouselButtons
                            carouselIndex={carouselIndex}
                            maxIndex={maxIndex}
                            handlePrev={handlePrev}
                            handleNext={handleNext}
                        />
                    )}
                </div>
            </div>
            <div className={styles.carouselContainer}>
                <motion.div
                    ref={containerRef}
                    animate={controls}
                    className={styles.showsContainer}
                >
                    <Shows data={shows} />
                </motion.div>
            </div>
        </div>
    );
};
