import React from 'react';

const VideoPlayer = () => {
  return (
    <div>
      <h2>Video Player</h2>
      <video width="600" controls>
        <source src="path_to_your_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;
