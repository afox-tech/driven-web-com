"use client";

import React, { FC } from "react";
import { motion } from "motion/react";
import { PortableText } from "@portabletext/react";
import { DrivenButton } from "@/components/button";
import { Creators } from "./creators";
import {
  titleRowAnim,
  titleAnim,
  descriptionAnim,
  buttonAnim,
} from "./animations";
import { FeaturedCreatorsProps } from "./types";
import styles from "./styles.module.css";

export const FeaturedCreators: FC<FeaturedCreatorsProps> = ({ data }) => {
  const { title, description, creators, link } = data;
  const { text, url } = link || {};

  return (
    <section className={styles.featuredCreators}>
      <motion.div
        initial="initial"
        whileInView="inView"
        variants={titleRowAnim}
        className={styles.titleRow}
      >
        <motion.div variants={titleAnim} className={styles.titleContainer}>
          <PortableText value={title} />
        </motion.div>
        <div className={styles.descriptionContainer}>
          <motion.p variants={descriptionAnim} className={styles.description}>
            {description}
          </motion.p>
          <motion.div variants={buttonAnim} className={styles.buttonContainer}>
            <DrivenButton text={text} url={url} />
          </motion.div>
        </div>
      </motion.div>
      <div className={styles.creatorsRow}>
        <Creators creators={creators} />
      </div>
    </section>
  );
};
