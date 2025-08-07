import client from 'part:@sanity/base/client';
const fetchDocuments = () => client.fetch(`*[_type == 'homePage' {_id, _rev, name}`);
