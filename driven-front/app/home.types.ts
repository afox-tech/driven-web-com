import {
  Hero,
  ImagePanel,
  CarouselPanel,
  FeaturedShow,
  FeaturedCreators,
} from "@/sanity/types";
import { SanityImage } from "@/types/image.types";

export interface HomePageData {
  hero: Omit<Hero, "image"> & {
    image: SanityImage;
  };
  imagePanel: Omit<ImagePanel, "image"> & {
    image: SanityImage;
  };
  carouselPanel: Omit<CarouselPanel, "image"> & {
    image: SanityImage;
  };
  featuredShow: Omit<FeaturedShow, "backgroundImage"> & {
    backgroundImage: SanityImage;
  };
  featuredCreators: FeaturedCreators;
}
