import { CREATOR_QUERYResult } from '@/sanity/types';

export interface ShowsListProps {
    data: NonNullable<CREATOR_QUERYResult>['shows'];
}
