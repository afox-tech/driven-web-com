export const homePageType = {
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  options: {
    singleton: true,
  },
  fields: [
    {
      name: 'hero',
      title: 'Hero',
      type: 'hero',
    },
    {
      name: 'imagePanel',
      title: 'Image Panel',
      type: 'imagePanel',
    },
    {
      name: 'carouselPanel',
      title: 'Carousel Panel',
      type: 'carouselPanel',
    },
    {
      name: 'featuredShow',
      title: 'Featured Show',
      type: 'featuredShow',
    },
    {
      name: 'featuredCreators',
      title: 'Featured Creators',
      type: 'featuredCreators',
    },
    {
      name: 'faqs',
      title: 'FAQs',
      type: 'faq',
    },
  ],
  preview: {
    select: {
      title: 'hero.title',
      media: 'hero.image',
    },
  },
};
