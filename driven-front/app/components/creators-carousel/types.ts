import { CREATORS_QUERYResult, SHOW_QUERYResult } from '@/sanity/types';

export interface CreatorsProps {
    title: React.ReactNode;
    creators:
        | NonNullable<CREATORS_QUERYResult>
        | NonNullable<SHOW_QUERYResult>['creators'];
}
