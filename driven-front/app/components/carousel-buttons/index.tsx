'use client';

import { CarouselButton } from '@/components/button';
import { LeftArrow } from '@/icons/left-arrow';
import { RightArrow } from '@/icons/right-arrow';
import { motion } from 'motion/react';
import React from 'react';
import { buttonsAnim } from './animations';
import styles from './styles.module.css';
import { CarouselButtonsProps } from './types';

export const CarouselButtons: React.FC<CarouselButtonsProps> = ({
    maxIndex,
    carouselIndex,
    handlePrev,
    handleNext,
    className,
    carouselActive = true,
}) => {
    return (
        <motion.div
            style={{ visibility: carouselActive ? 'visible' : 'hidden' }}
            initial="initial"
            whileInView="inView"
            variants={buttonsAnim}
            className={`${styles.carouselButtonsContainer} ${className || ''}`}
        >
            <CarouselButton disabled={carouselIndex === 0} onClick={handlePrev}>
                <LeftArrow />
            </CarouselButton>
            <CarouselButton
                disabled={carouselIndex === maxIndex}
                onClick={handleNext}
            >
                <RightArrow />
            </CarouselButton>
        </motion.div>
    );
};
