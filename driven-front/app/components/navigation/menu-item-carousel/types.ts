import { MAIN_NAV_QUERYResult } from '@/sanity/types';

export interface MenuItemCarouselPropsType {
    carouselItems: NonNullable<
        MAIN_NAV_QUERYResult[number]['menuItems'][number]['linkedItems']
    >;
}
