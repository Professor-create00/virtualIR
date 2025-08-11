

import React from 'react';
import Feature from './Feature';
import dragicon from '../assets/drag.png';
import bolt from '../assets/bolt.png';
import cloud from '../assets/cloud.png';
import cloud2 from '../assets/cloud2.png';
import fingerprint from '../assets/fingerprint.png';

const Features = () => {
  return (
    <div className="main-container mx-auto my-10 w-11/12">

      <div className="text-center mb-12">
        <p className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent text-lg md:text-xl lg:text-3xl font-medium mb-2">
          Features
        </p>
        <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold">
          Easily Build{' '}
          <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
            your Code
          </span>
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:w-11/12 mx-auto">
        <Feature title="Drag-and-drop" img={dragicon} />
        <Feature title="Multiple-platform" img={fingerprint} />
        <Feature title="Built in Templates" img={bolt} />
        <Feature title="Real Time Preview" img={cloud} />
        <Feature title="Collaboration Tools" img={cloud2} />
        <Feature title="Web Security" img={cloud2} />
      </div>
    </div>
  );
};

export default Features;
