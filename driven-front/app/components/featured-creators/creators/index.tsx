'use client';

/* import { DrivenButton } from '@/components/button';
import { BUTTON_STYLES } from '@/components/button/constants'; */
import { MOBILE_BREAKPOINT } from '@/constants/media-queries';
import { useCarousel } from '@/hooks/use-carousel';
import { LeftChevron } from '@/icons/left-chevron';
import { RightChevron } from '@/icons/right-chevron';
import { motion } from 'motion/react';
import Image from 'next/image';
import { FC } from 'react';
import { useMediaLayout } from 'use-media';
import { creatorsAnim, creatorsContAnim } from './animations';
import styles from './styles.module.css';
import { CreatorsProps } from './types';

export const Creators: FC<CreatorsProps> = ({ creators }) => {
    const isDesktop = useMediaLayout(MOBILE_BREAKPOINT);
    const { carouselIndex, setCarouselIndex, containerRef, controls } =
        useCarousel(creators);

    const handlePrev = () => {
        setCarouselIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setCarouselIndex((prev) => Math.min(creators.length - 1, prev + 1));
    };

    return (
        <div className={styles.creators}>
            {!isDesktop && (
                <div className={styles.carouselButtons}>
                    <button
                        disabled={carouselIndex === 0}
                        onClick={handlePrev}
                        className={styles.carouselButton}
                    >
                        <LeftChevron />
                    </button>
                    <button
                        disabled={carouselIndex === creators.length - 1}
                        onClick={handleNext}
                        className={styles.carouselButton}
                    >
                        <RightChevron />
                    </button>
                </div>
            )}
            <motion.div
                ref={containerRef}
                animate={controls}
                variants={creatorsContAnim}
                initial="initial"
                whileInView="inView"
                className={styles.creatorsCardsContainer}
            >
                {creators.map((creator) => {
                    const { name, image, slug } = creator;
                    return (
                        <motion.div
                            variants={creatorsAnim}
                            key={slug}
                            className={styles.creatorCard}
                        >
                            <div className={styles.imageContainer}>
                                <div className={styles.imageMask}>
                                    <Image
                                        src={image.url || ''}
                                        alt={name || 'Creator image'}
                                        fill
                                        sizes="(max-width: 768px) 75vw, 35vw"
                                        className={styles.creatorImage}
                                    />
                                </div>
                            </div>
                            <h3 className={styles.creatorName}>
                                <em>{name}</em>
                            </h3>
                            <p className={`smallText ${styles.creatorBio}`}>
                                {creator.bioShort}
                            </p>
                            {/*                             <div className={styles.buttonContainer}>
                                <DrivenButton
                                    text="View Profile"
                                    url={`/creator/${slug}`}
                                    buttonStyle={BUTTON_STYLES.TERTIARY}
                                />
                            </div> */}
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    );
};
