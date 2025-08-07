import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';

import { dmSans, recordLazer } from './fonts';

import { SmoothScrolling } from '@/components/smooth-scroll';
import { SanityLive, sanityFetch } from '@/sanity/live';
import { FOOTER_QUERY } from '@/sanity/queries/footer-query';
import { MAIN_NAV_QUERY } from '@/sanity/queries/main-nav-query';
import { TOP_NAV_QUERY } from '@/sanity/queries/top-nav-query';
import styles from './app.module.css';
import { Header } from './components/header';
import { Navigation } from './components/navigation';
import './styles/colors.css';
import './styles/globals.css';
import './styles/typography.css';

import { Footer } from '@/components/footer';

export const metadata: Metadata = {
    title: 'Driven',
    description:
        'Watch curated car content, connect with other car people, and stay current on the latest news and trends in automotive—all in one place.',
};

const RootLayout = async ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    const [
        { data: navigationDataArr },
        { data: footerDataArr },
        { data: topNavDataArr },
    ] = await Promise.all([
        sanityFetch({ query: MAIN_NAV_QUERY }),
        sanityFetch({ query: FOOTER_QUERY }),
        sanityFetch({ query: TOP_NAV_QUERY }),
    ]);
    const navigationData = navigationDataArr[0];
    const footerData = footerDataArr[0];
    const topNavData = topNavDataArr[0];

    return (
        <html
            lang="en"
            className={`${dmSans.variable} ${recordLazer.variable}`}
        >
            <GoogleAnalytics gaId="G-PQJT1DHW9D" />

            <head>
                <meta property="og:image" content="/meta-static.jpg" />
                <meta property="og:image:type" content="image/jpg" />
                <meta property="og:image:width" content="4096" />
                <meta property="og:image:height" content="2304" />
                <meta property="og:title" content="Driven" />
                <meta
                    property="og:description"
                    content="Watch curated car content, connect with other car people, and stay current on the latest news and trends in automotive—all in one place."
                />
                <meta property="og:url" content="https://getdriven.co" />
                <meta name="twitter:image" content="/meta-static.jpg" />
                <meta name="twitter:image:type" content="image/jpg" />
                <meta name="twitter:image:width" content="4096" />
                <meta name="twitter:image:height" content="2304" />
                <meta name="twitter:title" content="Driven" />
                <meta
                    name="twitter:description"
                    content="Watch curated car content, connect with other car people, and stay current on the latest news and trends in automotive—all in one place."
                />
                <meta name="twitter:url" content="https://getdriven.co" />
            </head>

            <body>
                <SmoothScrolling>
                    <div className={styles.appContainer}>
                        <div>
                            <Header data={topNavData.links} />
                            <Navigation data={navigationData} />
                            {children}
                            <Footer data={footerData} />
                        </div>
                    </div>
                </SmoothScrolling>

                <SanityLive />
            </body>
            <GoogleAnalytics gaId="G-PQJT1DHW9D" />
        </html>
    );
};

export default RootLayout;
