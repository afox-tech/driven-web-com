import { HOME_QUERYResult } from '@/sanity/types';

export interface HeroTitlePropsType {
    title: NonNullable<HOME_QUERYResult>['hero']['title'];
}
