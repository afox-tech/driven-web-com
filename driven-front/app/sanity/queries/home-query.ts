import { defineQuery } from 'next-sanity';

export const HOME_QUERY = defineQuery(`*[
  _type == "homePage"
][0]{
  ...,
  hero{
    ...,
    "backgroundVideo": {
    "_id": backgroundVideo.asset->_id,
      "url": backgroundVideo.asset->url,
      "metadata": backgroundVideo.asset->metadata
    },
    "heroVideo": {
    "_id": heroVideo.asset->_id,
      "url": heroVideo.asset->url,
      "metadata": heroVideo.asset->metadata
    }    
  },
  imagePanel{
    ...,
    "image": {
      "_id": image.asset->_id,
      "url": image.asset->url,
      "metadata": image.asset->metadata
    }
  },
  carouselPanel{
    ...,
    "carouselVideo": {
      "_id": carouselVideo.asset->_id,
      "url": carouselVideo.asset->url,
      "metadata": carouselVideo.asset->metadata
    }
  },
  featuredShow {
    ...,
    "backgroundImage": {
      "_id": backgroundImage.asset->_id,
      "url": backgroundImage.asset->url,
      "metadata": backgroundImage.asset->metadata
    },
    "show": show->{ 
      ..., 
      "slug": slug.current,
      "logo": logo.asset->{ 
        "_id": _id,
        "url": url,
        "metadata": metadata
      },
      "episodes": episodes[]{ 
        ..., 
        "image": image.asset->{ 
          _id,
          url,
          metadata 
          
        }
      }
    }
  },
  featuredCreators {
    ...,
    "creators": creators[]->{
      ...,
      "image": {
        "_id": image.asset->_id,
        "url": image.asset->url,
        "metadata": image.asset->metadata
      },
      "slug": slug.current
    }
  }
}`);
