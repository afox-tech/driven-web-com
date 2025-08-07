import { HOME_QUERYResult } from '@/sanity/types';

type Episode =
    NonNullable<HOME_QUERYResult>['featuredShow']['show']['episodes'][0];

export interface EpisodesListProps {
    data: Episode[];
}
