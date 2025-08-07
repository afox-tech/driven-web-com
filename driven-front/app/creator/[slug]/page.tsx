import { sanityFetch } from '@/sanity/live';
import { CREATOR_QUERY } from '@/sanity/queries/creator-query';
import { CREATORS_QUERY } from '@/sanity/queries/creators-query';
import { notFound } from 'next/navigation';

import { CreatorsTitle } from '@/components/carousel-titles/creators';
import { RecentPostsTitle } from '@/components/carousel-titles/recent-posts';
import { ShowsTitle } from '@/components/carousel-titles/shows';
import { CreatorHero } from '@/components/creator-hero';
import { CreatorsCarousel } from '@/components/creators-carousel';
import { RecentPostsCarousel } from '@/components/recent-posts-carousel';
import { ShowsCarousel } from '@/components/shows-carousel';
import styles from './page.module.css';

import { PageParams } from './types';

const CreatorPage = async ({ params }: PageParams) => {
    const { slug } = (await params) as { slug: string };

    const [{ data: creatorData }, { data: creatorsData }] = await Promise.all([
        sanityFetch({
            query: CREATOR_QUERY,
            params: { slug },
        }),
        sanityFetch({ query: CREATORS_QUERY }),
    ]);

    if (!creatorData) {
        notFound();
    }
    const { shows } = creatorData;

    return (
        <div className={styles.creatorPage}>
            <CreatorHero data={creatorData} />
            <RecentPostsCarousel
                title={<RecentPostsTitle />}
                name={creatorData.name}
            />
            {shows && (
                <ShowsCarousel
                    title={<ShowsTitle name={creatorData.name} />}
                    shows={shows}
                />
            )}
            {creatorsData && (
                <CreatorsCarousel
                    title={<CreatorsTitle name={creatorData.name} />}
                    creators={creatorsData}
                />
            )}
        </div>
    );
};

export default CreatorPage;
