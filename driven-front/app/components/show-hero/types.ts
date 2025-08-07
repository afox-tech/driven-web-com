import { SHOW_QUERYResult } from '@/sanity/types';

export interface ShowHeroProps {
    image: NonNullable<SHOW_QUERYResult>['image'];
    name: NonNullable<SHOW_QUERYResult>['name'];
    description: NonNullable<SHOW_QUERYResult>['description'];
    watchLink: NonNullable<SHOW_QUERYResult>['watchLink'];
    logo: NonNullable<SHOW_QUERYResult>['logo'];
}
