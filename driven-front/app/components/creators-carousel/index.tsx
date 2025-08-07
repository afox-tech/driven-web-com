'use client';

import { Creators } from '@/components/creators';
import { useCarousel } from '@/hooks/use-carousel';
import { motion } from 'motion/react';
import React from 'react';
import { CarouselButtons } from '../carousel-buttons';
import styles from './styles.module.css';
import { CreatorsProps } from './types';

export const CreatorsCarousel: React.FC<CreatorsProps> = ({
    title,
    creators,
}) => {
    const {
        containerRef,
        carouselIndex,
        maxIndex,
        handlePrev,
        handleNext,
        controls,
        carouselActive,
    } = useCarousel(creators || []);

    return (
        <div className={styles.moreCreatorsContainer}>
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
                    className={styles.creatorsContainer}
                >
                    <Creators data={creators} />
                </motion.div>
            </div>
        </div>
    );
};
