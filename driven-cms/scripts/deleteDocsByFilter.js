import client from 'part:@sanity/base/client';

client.delete({query: '*[_type == "panelTwo"]'}).then(console.log).catch(console.error);
