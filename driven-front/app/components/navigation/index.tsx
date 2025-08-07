'use client';
import { useApplicationStore } from '@/store/application';
import { AnimatePresence, motion } from 'motion/react';
import { FC } from 'react';
import { navigationAnim } from './animations';
import { PrimaryMenu } from './primary-menu';
import styles from './styles.module.css';
import { ExpandedIconLink, NavigationPropsType } from './types';

export const Navigation: FC<NavigationPropsType> = ({ data }) => {
    const { navigationOpen } = useApplicationStore();
    const { socialLinks } = data;
    return (
        <AnimatePresence>
            {navigationOpen && (
                <motion.nav
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={navigationAnim}
                    className={styles.applicationNavigation}
                >
                    <div className={styles.navigationMenuContainer}>
                        <PrimaryMenu data={data} />
                    </div>
                    <div className={styles.navigationFooter}>
                        <div className={styles.navigationSocialLinks}>
                            {socialLinks &&
                                socialLinks.map((link) => {
                                    const expandedLink: ExpandedIconLink =
                                        link as ExpandedIconLink;
                                    return (
                                        <a
                                            key={expandedLink._key}
                                            href={expandedLink.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {expandedLink.icon &&
                                                expandedLink.icon.url && (
                                                    <img
                                                        src={
                                                            expandedLink.icon
                                                                .url
                                                        }
                                                        alt={expandedLink.name}
                                                        className={
                                                            styles.socialIcon
                                                        }
                                                    />
                                                )}
                                        </a>
                                    );
                                })}
                        </div>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
};
