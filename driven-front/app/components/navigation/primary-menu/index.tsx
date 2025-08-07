'use client';

import { useApplicationStore } from '@/store/application';
import { usePathname } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import { MenuItem } from '../menu-item';
import { PrimaryMenuPropsType } from './types';

import styles from './styles.module.css';

export const PrimaryMenu: FC<PrimaryMenuPropsType> = ({ data }) => {
    const { homeItem, menuItems } = data;
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const pathName = usePathname();
    const [currPath] = useState<string>(pathName);
    const { setNavigationOpen } = useApplicationStore();

    useEffect(() => {
        if (currPath !== pathName) {
            setNavigationOpen(false);
        }
    }, [pathName, currPath, setNavigationOpen]);

    const handleMenuItemClick = (index: number) => {
        setActiveIndex(index === activeIndex ? 0 : index);
    };

    const handleHomeItemClick = () => {
        setActiveIndex(0);
        setNavigationOpen(false);
    };
    return (
        <div className={styles.primaryMenu}>
            <MenuItem
                link={homeItem}
                index={1}
                activeIndex={activeIndex}
                clickHandler={handleHomeItemClick}
            />
            {menuItems.map((item, index: number) => {
                return (
                    <MenuItem
                        key={`menu-item-${index}`}
                        item={item}
                        index={index + 2}
                        activeIndex={activeIndex}
                        clickHandler={handleMenuItemClick}
                    />
                );
            })}
        </div>
    );
};
