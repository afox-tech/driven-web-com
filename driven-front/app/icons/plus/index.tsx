import { COL_PRIMARY_WHITE } from '@/constants/colors';
import { FC } from 'react';
import { PlusIconProps } from './types';

export const PlusIcon: FC<PlusIconProps> = ({ stroke = COL_PRIMARY_WHITE }) => {
    return (
        <svg viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M26.5762 0.323242L26.5766 53.4009M53.1152 26.8623H0.0371105"
                strokeWidth="2"
                stroke={stroke}
            />
        </svg>
    );
};
