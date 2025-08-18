import React from 'react';

const VideoSection = () => {
  return (
    <section id="video" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/y8Yv4pnO7qc"
            title="Roman Carnival Overture Op. 9 for Five Trombones"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            Watch how our trombones are crafted and hear their beautiful sound
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;