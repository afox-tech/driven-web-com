import { sanityFetch } from '@/sanity/live';
import { SHOW_QUERY } from '@/sanity/queries/show-query';
import { SHOWS_QUERY } from '@/sanity/queries/shows-query';
import { notFound } from 'next/navigation';

import { FeaturedTalentTitle } from '@/components/carousel-titles/featured-talent';
import { RelatedShowsTitle } from '@/components/carousel-titles/related-shows';
import { CreatorsCarousel } from '@/components/creators-carousel';
import { ShowEpisodesCarousel } from '@/components/show-episodes-carousel';
import { ShowHeroComponent } from '@/components/show-hero';
import { ShowsCarousel } from '@/components/shows-carousel';

import styles from './page.module.css';

import { PageParams } from './types';

const ShowPage = async ({ params }: PageParams) => {
    const { slug } = (await params) as { slug: string };

    const [{ data: showData }, { data: showsData }] = await Promise.all([
        sanityFetch({
            query: SHOW_QUERY,
            params: { slug },
        }),
        sanityFetch({ query: SHOWS_QUERY }),
    ]);

    if (!showData) {
        notFound();
    }

    const { creators, episodes, image, name, description, watchLink, logo } =
        showData;

    if (showData) {
        return (
            <div className={styles.page}>
                <main className={styles.main}>
                    <ShowHeroComponent
                        image={image}
                        name={name}
                        description={description}
                        watchLink={watchLink}
                        logo={logo}
                    />
                    <ShowEpisodesCarousel data={episodes} />
                    {creators && (
                        <CreatorsCarousel
                            title={<FeaturedTalentTitle />}
                            creators={creators}
                        />
                    )}
                    {showsData && (
                        <ShowsCarousel
                            title={<RelatedShowsTitle />}
                            shows={showsData}
                        />
                    )}
                </main>
            </div>
        );
    }
    return null;
};

export default ShowPage;
