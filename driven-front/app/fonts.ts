import localFont from 'next/font/local';

export const dmSans = localFont({
    src: [
        {
            path: '../public/fonts/dm-sans/Medium.woff2',
            weight: '500',
            style: 'normal',
        },
        {
            path: '../public/fonts/dm-sans/Black.woff2',
            weight: '900',
            style: 'normal',
        },
        {
            path: '../public/fonts/dm-sans/BlackItalic.woff2',
            weight: '900',
            style: 'italic',
        },
    ],
    variable: '--font-dm-sans',
});

export const recordLazer = localFont({
    src: [
        {
            path: '../public/fonts/record-lazer/Medium.woff2',
            weight: '500',
            style: 'normal',
        },
        {
            path: '../public/fonts/record-lazer/Black.woff2',
            weight: '900',
            style: 'normal',
        },
        {
            path: '../public/fonts/record-lazer/BlackItalic.woff2',
            weight: '900',
            style: 'italic',
        },
    ],
    variable: '--font-record-lazer',
});
