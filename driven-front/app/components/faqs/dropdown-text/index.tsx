'use client';

import { COL_PRIMARY_LIGHT_BLUE, COL_PRIMARY_WHITE } from '@/constants/colors';
import { PlusIcon } from '@/icons/plus';
import { AnimatePresence, motion } from 'motion/react';
import { FC, useState } from 'react';
import { dropdownTextAnim } from './animations';
import styles from './styles.module.css';
import { DropdownTextProps } from './types';
export const DropdownText: FC<DropdownTextProps> = ({ faq }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.faqDropdown}>
            <motion.header
                onClick={() => setIsOpen(!isOpen)}
                className={styles.questionContainer}
            >
                <motion.h2
                    initial={false}
                    animate={{
                        color: isOpen
                            ? COL_PRIMARY_WHITE
                            : COL_PRIMARY_LIGHT_BLUE,
                    }}
                    className={styles.question}
                >
                    {faq.question}
                </motion.h2>
                <div className={styles.iconContainer}>
                    <motion.div
                        initial={false}
                        animate={{
                            rotate: isOpen ? 45 : 0,
                        }}
                        className={styles.icon}
                    >
                        <PlusIcon
                            stroke={
                                isOpen
                                    ? COL_PRIMARY_WHITE
                                    : COL_PRIMARY_LIGHT_BLUE
                            }
                        />
                    </motion.div>
                </div>
            </motion.header>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={dropdownTextAnim}
                    >
                        <p className={styles.answer}>{faq.answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
            <div className={styles.border} />
        </div>
    );
};
