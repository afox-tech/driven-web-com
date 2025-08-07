'use client';

import { FC } from 'react';

import { CarouselButtons } from '@/components/carousel-buttons';
import { useCarousel } from '@/hooks/use-carousel';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

import { buttonsAnim, itemAnim } from './animations';
import styles from './styles.module.css';
import { MenuItemCarouselPropsType } from './types';

export const MenuItemCarousel: FC<MenuItemCarouselPropsType> = ({
    carouselItems,
}) => {
    const {
        carouselIndex,
        containerRef,
        controls,
        carouselActive,
        handlePrev,
        handleNext,
        maxIndex,
    } = useCarousel(carouselItems);

    if (!carouselItems || carouselItems.length === 0) {
        return null;
    }

    return (
        <div className={styles.menuItemCarousel}>
            <motion.div
                ref={containerRef}
                animate={controls}
                className={styles.carouselContainer}
            >
                {carouselItems.map((item) => {
                    const path = `/${item._type}/${item.slug.current}`;
                    return (
                        <motion.div
                            variants={itemAnim}
                            initial="initial"
                            animate="inView"
                            key={item._id}
                            className={styles.carouselItem}
                        >
                            {item.image?.url && (
                                <div className={styles.imageContainer}>
                                    <Link href={path}>
                                        <Image
                                            src={item.thumb?.url || ''}
                                            alt={
                                                item.name ||
                                                'Carousel item image'
                                            }
                                            fill
                                            sizes="(max-width: 768px) 75vw, 35vw"
                                            className={styles.carouselImage}
                                        />
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </motion.div>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={buttonsAnim}
                className={styles.buttonContainer}
            >
                <div className={styles.buttons}>
                    <CarouselButtons
                        carouselIndex={carouselIndex}
                        maxIndex={maxIndex}
                        handlePrev={handlePrev}
                        handleNext={handleNext}
                        carouselActive={carouselActive}
                    />
                </div>
            </motion.div>
        </div>
    );
};
