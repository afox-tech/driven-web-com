'use client';

import { MOBILE_BREAKPOINT } from '@/constants/media-queries';
import { LogoLarge } from '@/icons/logo-large';
import { LogoSmall } from '@/icons/logo-small';
import { useApplicationStore } from '@/store/application';
import classNames from 'classnames';
import Link from 'next/link';
import { FC } from 'react';
import { useMediaLayout } from 'use-media';
import { RightButtons } from './right-buttons';
import styles from './styles.module.css';
import { TopNavPropsType } from './types';

export const Header: FC<TopNavPropsType> = ({ data }) => {
    const { navigationOpen } = useApplicationStore();
    const isDesktop = useMediaLayout(MOBILE_BREAKPOINT);

    const logoClasses = classNames(styles.logo, {
        [styles.navigationActive]: navigationOpen && !isDesktop,
    });

    return (
        <div className={styles.appHeader}>
            <Link href={'/'} className={logoClasses}>
                {!isDesktop && navigationOpen ? <LogoSmall /> : <LogoLarge />}
            </Link>

            <RightButtons data={data} />
        </div>
    );
};
