import { LinkType } from '@/types/link.types';
import { BUTTON_STYLES } from './constants';

type ButtonStyles = (typeof BUTTON_STYLES)[keyof typeof BUTTON_STYLES];

type ButtonBase = Omit<LinkType, '_type'>;

export interface ButtonPropsType extends ButtonBase {
    buttonStyle?: ButtonStyles;
    icon?: React.ReactNode;
    onClick?: (e: React.MouseEvent) => void;
}
