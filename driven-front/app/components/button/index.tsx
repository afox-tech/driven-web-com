'use client';

import classnames from 'classnames';
import { motion } from 'motion/react';
import Link from 'next/link';
import { forwardRef } from 'react';
import { BUTTON_STYLES } from './constants';
import styles from './styles.module.css';
import { ButtonPropsType } from './types';

export { BUTTON_STYLES } from './constants';

export const Button = forwardRef<
    HTMLAnchorElement,
    ButtonPropsType & {
        split?: boolean;
        onClick?: (e: React.MouseEvent) => void;
    }
>(({ text, url, buttonStyle, icon, split, onClick }, ref) => {
    const buttonClass = classnames(styles.drivenButton, {
        [styles.primaryButton]:
            buttonStyle === BUTTON_STYLES.PRIMARY || buttonStyle === undefined,
        [styles.secondaryButton]: buttonStyle === BUTTON_STYLES.SECONDARY,
        [styles.tertiaryButton]: buttonStyle === BUTTON_STYLES.TERTIARY,
        [styles.textButton]: buttonStyle === BUTTON_STYLES.TEXT,
        [styles.splitButton]: split,
    });

    if (split) {
        return (
            <Link
                className={buttonClass}
                onClick={onClick ? onClick : undefined}
                href={url}
                ref={ref as React.RefObject<HTMLAnchorElement>}
            >
                <span className={styles.splitText}>{text}</span>
                <span className={styles.splitIcon}>{icon}</span>
            </Link>
        );
    }

    return (
        <Link
            className={buttonClass}
            onClick={onClick ? onClick : undefined}
            href={url}
            ref={ref as React.RefObject<HTMLAnchorElement>}
        >
            {text}
            {icon && <span className={styles.iconGap}>{icon}</span>}
        </Link>
    );
});

Button.displayName = 'Button';

export const DrivenButton = motion(Button);

interface CarouselButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

export const CarouselButton: React.FC<CarouselButtonProps> = ({
    children,
    className,
    ...props
}) => (
    <button
        type="button"
        className={`${styles.carouselButton} ${className ?? ''}`}
        {...props}
    >
        {children}
    </button>
);
