import { FC } from 'react';
import { SanityImage } from 'sanity-image';
import { ImageProps } from './types';

export const ImageComponent: FC<ImageProps> = ({ data }) => {
    if (!data || !data._id) {
        return null;
    }
    //TODO make baseURl env variable
    return (
        <SanityImage
            id={data._id}
            baseUrl="https://cdn.sanity.io/images/nmbqfl7z/production/"
        />
    );
};
