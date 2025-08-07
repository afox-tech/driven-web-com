import { CREATOR_QUERYResult, SHOWS_QUERYResult } from '@/sanity/types';

export interface ShowsProps {
    title: React.ReactNode;
    shows:
        | NonNullable<CREATOR_QUERYResult>['shows']
        | NonNullable<SHOWS_QUERYResult>;
}
