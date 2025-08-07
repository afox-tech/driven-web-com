'use client';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { MOBILE_BREAKPOINT } from '@/constants/media-queries';
import { PortableText } from '@portabletext/react';
import { motion } from 'motion/react';
import { FC } from 'react';
import { useMediaLayout } from 'use-media';

import { buttonAnim, imgAnim, pAnim, titleAnim } from './animations';

import styles from './styles.module.css';
import { CarouselPanelProps } from './types';

export const CarouselPanelComponent: FC<CarouselPanelProps> = ({ data }) => {
    const isDesktop = useMediaLayout(MOBILE_BREAKPOINT);
    if (isDesktop) {
        return (
            <section className={styles.carouselPanelSection}>
                <div className={styles.textContainer}>
                    <motion.div
                        initial="initial"
                        whileInView="inView"
                        variants={titleAnim}
                        className={styles.title}
                    >
                        <PortableText value={data.title} />
                    </motion.div>

                    <motion.p
                        initial="initial"
                        whileInView="inView"
                        variants={pAnim}
                        className={styles.description}
                    >
                        {data.description}
                    </motion.p>
                    <div className={styles.buttonContainer}>
                        <DrivenButton
                            initial="initial"
                            whileInView="inView"
                            variants={buttonAnim}
                            text={data.link.text}
                            url={data.link.url}
                            buttonStyle={BUTTON_STYLES.PRIMARY}
                        />
                    </div>
                </div>
                <motion.div
                    initial="initial"
                    whileInView="inView"
                    variants={imgAnim}
                    className={styles.carouselPanel}
                >
                    <div className={styles.carouselPanelVideo}>
                        {data.carouselVideo?.url && (
                            <video
                                src={data.carouselVideo.url}
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        )}
                    </div>
                </motion.div>
            </section>
        );
    }
    return (
        <section className={styles.carouselPanelSection}>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={titleAnim}
                className={styles.title}
            >
                <PortableText value={data.title} />
            </motion.div>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={imgAnim}
                className={styles.carouselPanel}
            >
                <div className={styles.carouselPanelVideo}>
                    {data.carouselVideo?.url && (
                        <video
                            src={data.carouselVideo.url}
                            autoPlay
                            muted
                            loop
                            playsInline
                        />
                    )}
                </div>
            </motion.div>
            <motion.p
                initial="initial"
                whileInView="inView"
                variants={pAnim}
                className={styles.description}
            >
                {data.description}
            </motion.p>
            <div className={styles.buttonContainer}>
                <DrivenButton
                    initial="initial"
                    whileInView="inView"
                    variants={buttonAnim}
                    text={data.link.text}
                    url={data.link.url}
                    buttonStyle={BUTTON_STYLES.PRIMARY}
                />
            </div>
        </section>
    );
};
