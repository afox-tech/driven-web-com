'use client';

//import { EmailSignupForm } from '@/components/email-signup-form';
import { LogoLarge } from '@/icons/logo-large';
import { motion } from 'motion/react';
import { FC } from 'react';

import { linksAnim, logoAnim /* signupAnim */ } from './animations';
import styles from './styles.module.css';
import { LinksLogoProps } from './types';

export const LinksLogo: FC<
    LinksLogoProps
> = (/* { leftLinks, rightLinks } */) => {
    /* const leftGroupLinks = leftLinks?.links;
    const rightGroupLinks = rightLinks?.links; */
    return (
        <>
            <div className={styles.footerRow}>
                <motion.div
                    className={styles.linkContainer}
                    initial="initial"
                    whileInView="inView"
                    variants={linksAnim}
                >
                    <div className={styles.linksColumn}>
                        {/* <p className={styles.linkTitle}>{leftLinks?.title}</p>
                        {leftGroupLinks?.map((item) => (
                            <a
                                key={item._key}
                                href={item.url}
                                className={`link ${styles.link}`}
                            >
                                {item.text}
                            </a>
                        ))} */}
                    </div>
                    <div className={styles.linksColumn}>
                        {/* <p className={styles.linkTitle}>{rightLinks?.title}</p>
                        {rightGroupLinks?.map((item) => (
                            <a
                                key={item._key}
                                href={item.url}
                                className={`link ${styles.link}`}
                            >
                                {item.text}
                            </a>
                        ))} */}
                    </div>
                </motion.div>
                {/* <motion.div
                    initial="initial"
                    whileInView="inView"
                    variants={signupAnim}
                    className={styles.signupColumn}
                >
                    <EmailSignupForm />
                </motion.div> */}
            </div>
            <motion.div
                initial="initial"
                whileInView="inView"
                variants={logoAnim}
                className={styles.logoLargeWrapper}
            >
                <LogoLarge />
            </motion.div>
        </>
    );
};
