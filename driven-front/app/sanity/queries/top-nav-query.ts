import { defineQuery } from 'next-sanity';

export const TOP_NAV_QUERY = defineQuery(`*[_type in ["topNav"]]{
  ...,
  links[]
}
  
`);
