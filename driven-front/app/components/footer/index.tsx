'use client';

import React, { FC } from 'react';
import styles from './styles.module.css';
import { FooterProps } from './types';
import { ImageText } from './image-text';
import { LinksLogo } from './links-logo';

export const Footer: FC<FooterProps> = ({ data }) => {
    if (!data) return null;
    const { image, leftLinks, rightLinks, title, link } = data;

    return (
        <footer className={styles.footer}>
            <ImageText image={image} title={title} link={link} />
            <LinksLogo leftLinks={leftLinks} rightLinks={rightLinks} />
        </footer>
    );
};
