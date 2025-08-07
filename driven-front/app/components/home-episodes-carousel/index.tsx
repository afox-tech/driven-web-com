'use client';

import { FC } from 'react';

import { CarouselButtons } from '@/components/carousel-buttons';
import { useCarousel } from '@/hooks/use-carousel';
import { motion } from 'motion/react';

import { Episodes } from '@/components/episodes';
import styles from './styles.module.css';
import { EpisodesProps } from './types';

export const HomeEpisodesCarousel: FC<EpisodesProps> = ({ data }) => {
    const {
        carouselIndex,
        containerRef,
        controls,
        handlePrev,
        handleNext,
        maxIndex,
        carouselActive,
    } = useCarousel(data);

    if (!data || data.length === 0) {
        return null;
    }

    return (
        <div className={styles.episodesCarousel}>
            <motion.div
                ref={containerRef}
                animate={controls}
                className={styles.episodesContainer}
            >
                <Episodes data={data} />
            </motion.div>
            <div className={styles.buttonsContainer}>
                <CarouselButtons
                    carouselIndex={carouselIndex}
                    maxIndex={maxIndex}
                    handlePrev={handlePrev}
                    handleNext={handleNext}
                    carouselActive={carouselActive}
                />
            </div>
        </div>
    );
};
