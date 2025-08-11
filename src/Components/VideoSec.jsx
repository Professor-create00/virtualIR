// import React from 'react'
import video1 from "../assets/video1.mp4"
import video2 from "../assets/video2.mp4"


import React from 'react';

const VideoSec = () => {
  return (
    <>
      <div className="video-container md:my-9 lg:my-9 my-3">
        <div className="videos flex md:w-11/12 lg:w-4/5 md:mx-auto">
          <div className="video1 w-2/4 md:mx-2">
            <video
              autoPlay
              loop
              muted
              className="rounded-lg"
              src={video1}
            ></video>
          </div>
          <div className="video2 w-2/4 md:mx-1">
            <video
              className="rounded-lg"
              autoPlay
              loop
              muted
              src={video2}
            ></video>
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoSec;
