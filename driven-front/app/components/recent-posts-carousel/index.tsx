'use client';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { Posts } from '@/components/posts';
import { useCarousel } from '@/hooks/use-carousel';
import { motion } from 'motion/react';
import React from 'react';
import { CarouselButtons } from '../carousel-buttons';
import { buttonAnim, buttonContAnim } from './animations';
import mockData from './mock-data.json';
import styles from './styles.module.css';
import { RecentPostsProps } from './types';

export const RecentPostsCarousel: React.FC<RecentPostsProps> = ({
    title,
    name,
}) => {
    const firstName = name.split(' ')[0];
    const {
        containerRef,
        carouselIndex,
        maxIndex,
        handlePrev,
        handleNext,
        controls,
        carouselActive,
    } = useCarousel(mockData);

    return (
        <div className={styles.recentPostsContainer}>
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
                    className={styles.postsContainer}
                >
                    <Posts data={mockData} />
                </motion.div>
            </div>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={buttonContAnim}
                className={styles.followButton}
            >
                <DrivenButton
                    variants={buttonAnim}
                    text={`Follow ${firstName}`}
                    url="#"
                    buttonStyle={BUTTON_STYLES.PRIMARY}
                />
            </motion.div>
        </div>
    );
};
