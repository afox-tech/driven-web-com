'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { VideoModal } from '@/components/video-modal';
import { RightCaret } from '@/icons/right-caret';
import {
    bgAnim,
    buttonAnim,
    buttonContAnim,
    pAnim,
    titleAnim,
} from './animations';
import { HeroTitle } from './hero-title';
import styles from './styles.module.css';
import { HeroPropsType } from './types';

export const HomeHeroComponent = ({ data }: HeroPropsType) => {
    const { signupLink, watchLink, title, backgroundVideo, heroVideo } = data;
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

    const handleWatchClick = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsVideoModalOpen(true);
    };

    return (
        <section className={styles.heroComponentSection}>
            <motion.div
                initial="initial"
                animate="inView"
                variants={bgAnim}
                className={styles.backgroundVideoContainer}
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className={styles.backgroundVideo}
                >
                    {backgroundVideo && backgroundVideo.url && (
                        <source src={backgroundVideo.url} type="video/mp4" />
                    )}
                </video>
            </motion.div>
            <div className={styles.heroContent}>
                <motion.div
                    initial="initial"
                    animate="inView"
                    variants={titleAnim}
                    className={styles.title}
                >
                    <HeroTitle title={title} />
                </motion.div>
                <motion.p
                    initial="initial"
                    animate="inView"
                    variants={pAnim}
                    className={styles.description}
                >
                    {data.description}
                </motion.p>
                <motion.div
                    className={styles.buttonContainer}
                    initial="initial"
                    animate="inView"
                    variants={buttonContAnim}
                >
                    <DrivenButton
                        variants={buttonAnim}
                        text={signupLink.text}
                        url={signupLink.url}
                        buttonStyle={BUTTON_STYLES.PRIMARY}
                    />
                    <DrivenButton
                        variants={buttonAnim}
                        text={watchLink.text}
                        url="#"
                        buttonStyle={BUTTON_STYLES.SECONDARY}
                        icon={<RightCaret color="black" />}
                        onClick={handleWatchClick}
                    />
                </motion.div>
            </div>
            {heroVideo?.url && (
                <VideoModal
                    isOpen={isVideoModalOpen}
                    onClose={() => setIsVideoModalOpen(false)}
                    videoUrl={heroVideo.url}
                />
            )}
        </section>
    );
};
