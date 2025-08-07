import { CREATORS_QUERYResult, SHOW_QUERYResult } from '@/sanity/types';

export interface CreatorListProps {
    data:
        | NonNullable<CREATORS_QUERYResult>
        | NonNullable<SHOW_QUERYResult>['creators'];
}
