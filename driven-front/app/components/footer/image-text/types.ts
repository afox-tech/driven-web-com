import { FOOTER_QUERYResult } from '@/sanity/types';

export interface ImageTextProps {
    image: NonNullable<FOOTER_QUERYResult>[0]['image'];
    title: NonNullable<FOOTER_QUERYResult>[0]['title'];
    link: NonNullable<FOOTER_QUERYResult>[0]['link'];
}
