import { defineQuery } from 'next-sanity';
export const CREATOR_QUERY = defineQuery(`*[
  _type == "creator" && slug.current == $slug
  
][0]
{
    ...,
    "image":image.asset-> {
      _id,
      url,
      metadata
    },
    "shows": shows[]->{
      ...,
      "image": image.asset->{
        _id,
        url,
        metadata
      },
      "thumb": thumb.asset->{
        _id,
        url,
        metadata
      }
    }
  }
`);
