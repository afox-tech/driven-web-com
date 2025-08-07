import { SHOW_QUERYResult } from '@/sanity/types';

export interface ShowEpisodesProps {
    data: NonNullable<SHOW_QUERYResult>['episodes'];
}
