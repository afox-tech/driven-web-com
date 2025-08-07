"use client";

import React, { FC } from "react";
import { motion } from "motion/react";
import { DropdownText } from "./dropdown-text";
import { FaqProps } from "./types";
import { titleAnim, faqContAnim, faqAnim } from "./animations";
import styles from "./styles.module.css";

export const FaqsComponent: FC<FaqProps> = ({ data }) => {
  return (
    <motion.div
      initial="initial"
      whileInView="inView"
      variants={faqContAnim}
      className={styles.faqsComponent}
    >
      <motion.h1
        initial="initial"
        whileInView="inView"
        variants={titleAnim}
        className={styles.title}
      >
        FAQ
      </motion.h1>
      <div className={styles.border} />

      {data.map((faq, index) => (
        <motion.div variants={faqAnim} key={`faq-${index}`}>
          <DropdownText faq={faq} />
        </motion.div>
      ))}
    </motion.div>
  );
};
