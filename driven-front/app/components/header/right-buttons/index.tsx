/* import classNames from 'classnames'; */
import { FC } from 'react';
import { useMediaLayout } from 'use-media';
import styles from './styles.module.css';

import { BUTTON_STYLES, DrivenButton } from '@/components/button';
import { MOBILE_BREAKPOINT } from '@/constants/media-queries';
/* import { Burger } from '@/icons/burger';
import { Close } from '@/icons/close'; */
import { useApplicationStore } from '@/store/application';
import { TopNavPropsType } from '../types';

export const RightButtons: FC<TopNavPropsType> = ({ data }) => {
    const { navigationOpen /* setNavigationOpen */ } = useApplicationStore();
    const isDesktop = useMediaLayout(MOBILE_BREAKPOINT);

    /*     const buttonClasses = classNames(styles.burgerButton, {
        [styles.burgerActive]: navigationOpen,
    }); */

    return (
        <div className={styles.rightButtons}>
            {isDesktop || navigationOpen
                ? data?.map((item) => (
                      <DrivenButton
                          key={item._key}
                          text={item.text}
                          buttonStyle={BUTTON_STYLES.TERTIARY}
                          url={item.url}
                      />
                  ))
                : null}
            {/*             <button
                className={buttonClasses}
                onClick={() => setNavigationOpen(!navigationOpen)}
            >
                {navigationOpen ? <Close /> : <Burger />}
            </button> */}
        </div>
    );
};
