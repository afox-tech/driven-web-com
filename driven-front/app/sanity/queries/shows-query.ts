import { defineQuery } from 'next-sanity';

export const SHOWS_QUERY = defineQuery(`*[
  _type == "show"
]{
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
}`);
