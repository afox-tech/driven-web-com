import { defineQuery } from 'next-sanity';
export const CREATORS_QUERY = defineQuery(`*[
  _type == "creator" 
  
]
{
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
`);
