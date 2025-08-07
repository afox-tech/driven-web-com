import { TOP_NAV_QUERYResult } from '@/sanity/types';

export interface TopNavPropsType {
    data: NonNullable<TOP_NAV_QUERYResult[number]>['links'];
}
