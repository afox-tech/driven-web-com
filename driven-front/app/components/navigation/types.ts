import { MAIN_NAV_QUERYResult, SanityImageMetadata } from '@/sanity/types';

export type ExpandedIconLink = {
    _key: string;
    _type: 'iconLink';
    name: string;
    icon: {
        _id: string;
        url: string | null;
        metadata: SanityImageMetadata | null;
    };
    url?: string;
};

export interface NavigationPropsType {
    data: NonNullable<MAIN_NAV_QUERYResult[number]>;
}
