import { defineQuery } from 'next-sanity';

export const MAIN_NAV_QUERY = defineQuery(`*[_type in ["navigation"]]{
  ..., 
  socialLinks[]{ 
      ..., 
      "icon": icon.asset->{ 
        _id,
        url,
        metadata
      }
    },
    menuItems[]{
      ...,
      "linkedItems": linkedItems[]->{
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
        },
        "logo": logo.asset->{
          _id,
          url,
          metadata  
        },
      }
    }
  }
  
`);
