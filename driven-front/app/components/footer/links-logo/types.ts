import { FOOTER_QUERYResult } from '@/sanity/types';

export interface LinksLogoProps {
    leftLinks: NonNullable<FOOTER_QUERYResult>[0]['leftLinks'];
    rightLinks: NonNullable<FOOTER_QUERYResult>[0]['rightLinks'];
}
