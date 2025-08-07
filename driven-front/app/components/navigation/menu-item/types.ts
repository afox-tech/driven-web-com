import { MAIN_NAV_QUERYResult, SanityImageMetadata } from '@/sanity/types';

export interface MenuItemPropsType {
    index: number;
    activeIndex: number;
    item?: NonNullable<MAIN_NAV_QUERYResult[number]['menuItems'][number]>;
    link?: {
        url: string;
        text: string;
    };
    clickHandler: (index: number) => void;
}

export interface LinkedItemWithThumb {
    thumb: {
        url: string;
        alt?: string;
    };
    title: string;
    type: string;
    slug: string;
    _id: string;
}

export interface ResolvedImage {
    _id: string;
    url: string | null;
    metadata: SanityImageMetadata | null;
}

export interface Creator {
    _id: string;
    _type: 'creator';
    _createdAt: string;
    _updatedAt: string;
    _rev: string;
    name: string;
    image?: ResolvedImage;
    thumb?: ResolvedImage;
    slug: string;
}

export interface Show {
    _id: string;
    _type: 'show';
    _createdAt: string;
    _updatedAt: string;
    _rev: string;
    title: string;
    image?: ResolvedImage;
    thumb?: ResolvedImage;
    slug: string;
}
