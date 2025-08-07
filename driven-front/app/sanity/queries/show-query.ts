import { defineQuery } from 'next-sanity';

export const SHOW_QUERY = defineQuery(`*[
  _type == "show" && slug.current == $slug
][0]{
  ...,
  "image": image.asset->{
     _id,
     url,
     metadata
   },
  "logo": logo.asset->{
     _id,
     url,
     metadata
   },
  "episodes": episodes[]{
    ...,
    "image": image.asset->{
      _id,
      url,
      metadata
    }
  },
  "creators": creators[]->{
    ...,
    "image": image.asset->{
      _id,
      url,
      metadata
    },
    "thumb":thumb.asset-> {
      _id,
      url,
      metadata
    },
  }
}`);
