import { SVGAttributes } from 'react';
import geomiraImage from '@/Images/image.png';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
       <img
                src={geomiraImage}
                className="w-full max-w-md mt-12 md:mt-0"
                alt="Geomira Illustration"
            />
    );
}
