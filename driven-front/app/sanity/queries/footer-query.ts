import { defineQuery } from 'next-sanity';

export const FOOTER_QUERY = defineQuery(`*[_type in ["footer"]]{
  ...,
  "image": {
    "_id": image.asset->_id,
    "url": image.asset->url,
    "metadata": image.asset->metadata
  }
}

`);
