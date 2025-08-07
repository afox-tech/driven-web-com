import { sanityFetch } from '@/sanity/live';

import { HomeHeroComponent } from './components/home-hero';
import { ImagePanelComponent } from './components/image-panel';
import { CarouselPanelComponent } from './components/carousel-panel';
import { FeaturedShowComponent } from './components/featured-show';
import { FeaturedCreators } from './components/featured-creators';
import { FaqsComponent } from '@/components/faqs';
import { HOME_QUERY } from '@/sanity/queries/home-query';

import styles from './page.module.css';

const HomePage = async () => {
    const { data: homeData } = await sanityFetch({
        query: HOME_QUERY,
    });
    if (!homeData) {
        return null;
    }
    const {
        hero,
        imagePanel,
        carouselPanel,
        featuredShow,
        featuredCreators,
        faqs,
    } = homeData;

    return (
        <div className={styles.page}>
            <main className={styles.main}>
                <HomeHeroComponent data={hero} />
                <ImagePanelComponent data={imagePanel} />
                <CarouselPanelComponent data={carouselPanel} />
                <FeaturedShowComponent data={featuredShow} />
                <FeaturedCreators data={featuredCreators} />
                <FaqsComponent data={faqs} />
            </main>
        </div>
    );
};

export default HomePage;
