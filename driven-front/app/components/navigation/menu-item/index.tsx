import { PlusIcon } from '@/icons/plus';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { FC, useState } from 'react';
import { MenuItemCarousel } from '../menu-item-carousel';
import { menuItemAnims } from './animations';
import styles from './styles.module.css';
import { MenuItemPropsType } from './types';

export const MenuItem: FC<MenuItemPropsType> = ({
    index,
    item,
    link,
    activeIndex,
    clickHandler,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const itemNumber = `0${index}.`;
    const itemOpen = activeIndex === index;

    const { linkedItems } = item || {};

    if (item && linkedItems && linkedItems.length > 0) {
        return (
            <div className={styles.menuItemContainer}>
                <div
                    onClick={() => {
                        clickHandler(index);
                        setIsOpen(!isOpen);
                    }}
                    className={styles.menuItem}
                >
                    <h2 className={styles.itemNumber}>{itemNumber}</h2>
                    <h2 className={styles.itemName}>{item?.title}</h2>
                    <motion.div
                        initial={false}
                        animate={{
                            rotate: isOpen ? 45 : 0,
                        }}
                        className={styles.itemIcon}
                    >
                        <PlusIcon />
                    </motion.div>
                </div>
                <AnimatePresence initial={false}>
                    {itemOpen && linkedItems && (
                        <motion.div
                            key="content"
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={menuItemAnims}
                            transition={{ duration: 0.3 }}
                            className={styles.menuItemContent}
                        >
                            <MenuItemCarousel carouselItems={linkedItems} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }
    if (link) {
        return (
            <div
                className={styles.menuItemContainer}
                onClick={() => clickHandler(index)}
            >
                <Link href={link.url} className={styles.menuItem}>
                    <h2 className={styles.itemNumber}>{itemNumber}</h2>
                    <h2 className={styles.itemName}>{link?.text}</h2>
                    <div className={styles.itemIcon}></div>
                </Link>
            </div>
        );
    }
    return null;
};
