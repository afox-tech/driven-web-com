'use client';

import { FC } from 'react';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { CarouselButtons } from '@/components/carousel-buttons';
import { useCarousel } from '@/hooks/use-carousel';
import { RightCaret } from '@/icons/right-caret';
import { motion } from 'motion/react';

import { Episodes } from '@/components/episodes';
import {
    buttonAnim,
    buttonContAnim,
    episodeContAnim,
    titleAnim,
} from './animations';
import styles from './styles.module.css';
import { ShowEpisodesProps } from './types';

export const ShowEpisodesCarousel: FC<ShowEpisodesProps> = ({ data }) => {
    const {
        containerRef,
        carouselIndex,
        maxIndex,
        handlePrev,
        handleNext,
        controls,
        carouselActive,
    } = useCarousel(data || []);

    if (!data || data.length === 0) {
        return null;
    }

    return (
        <section className={styles.episodesCarousel}>
            <div className={styles.border} />
            <div className={styles.carouselHeader}>
                <div className={styles.carouselHeaderContent}>
                    <motion.div
                        initial="initial"
                        whileInView="inView"
                        variants={titleAnim}
                        className={styles.carouselHeaderTitle}
                    >
                        <h3>Watch</h3>
                        <h3>
                            <em>Season One</em>
                        </h3>
                        <h3>Now</h3>
                    </motion.div>
                    <div className={styles.carouselButtons}>
                        {carouselActive && (
                            <CarouselButtons
                                carouselIndex={carouselIndex}
                                maxIndex={maxIndex}
                                handlePrev={handlePrev}
                                handleNext={handleNext}
                                className={styles.carouselButtons}
                            />
                        )}
                    </div>
                </div>
            </div>
            <motion.div
                ref={containerRef}
                animate={controls}
                initial="initial"
                whileInView="inView"
                variants={episodeContAnim}
                className={styles.episodesContainer}
            >
                <Episodes data={data} />
            </motion.div>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={buttonContAnim}
                className={styles.carouselFooter}
            >
                <DrivenButton
                    variants={buttonAnim}
                    text="Start Watching"
                    url="#"
                    buttonStyle={BUTTON_STYLES.PRIMARY}
                    icon={<RightCaret />}
                />
            </motion.div>
        </section>
    );
};
