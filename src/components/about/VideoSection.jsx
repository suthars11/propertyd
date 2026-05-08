import React, { useState } from "react";

const VideoSection = () => {
  const [playingStates, setPlayingStates] = useState({});

  const projects = [
    {
      id: 1,
      videoUrl: "https://www.youtube.com/embed/XHOmBV4js_E",
      videoWatchUrl: "https://www.youtube.com/watch?v=XHOmBV4js_E",
      thumbnail: "https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-scaled.jpg",
      thumbnailSrcSet: "https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-scaled.jpg 2560w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-400x266.jpg 400w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-1201x800.jpg 1201w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-768x512.jpg 768w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-1536x1023.jpg 1536w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-2048x1364.jpg 2048w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-860x573.jpg 860w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-430x286.jpg 430w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-700x466.jpg 700w, https://propessence.in/wp-content/uploads/2026/02/cityscape-wuxi-150x100.jpg 150w",
      title: "Skyline Imperia Residences",
      description: "Skyline Imperia Residences is an ultra-modern luxury residential development located in one of the fastest-growing corridors"
    },
    {
      id: 2,
      videoUrl: "https://www.youtube.com/embed/XHOmBV4js_E",
      videoWatchUrl: "https://www.youtube.com/watch?v=XHOmBV4js_E",
      thumbnail: "https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1.jpg",
      thumbnailSrcSet: "https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1.jpg 730w, https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1-400x225.jpg 400w, https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1-430x242.jpg 430w, https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1-700x393.jpg 700w, https://propessence.in/wp-content/uploads/2026/02/1_0002_Residential-A-1-150x84.jpg 150w",
      title: "Grand Central Business Hub",
      description: "Grand Central Business Hub is a strategically positioned commercial development offering high-street retail shops and modern office spaces."
    }
  ];

  const handlePlayVideo = (id) => {
    setPlayingStates((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      <div className="flex flex-col md:flex-row gap-[30px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-[40px]">
        {projects.map((project) => (
          <div key={project.id} className="w-full md:w-1/2 flex flex-col">
                      <div className="relative w-full overflow-hidden rounded-none mb-2.5 aspect-video bg-black">
              {!playingStates[project.id] ? (
                <>
                
                  <div 
                    className="absolute inset-0 z-[2] transition-transform duration-500 ease-out hover:scale-110 cursor-pointer"
                    onClick={() => handlePlayVideo(project.id)}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      width={730}
                      height={410}
                      src={project.thumbnail}
                      className="w-full h-full object-cover object-center"
                      alt={project.title}
                      srcSet={project.thumbnailSrcSet}
                      sizes="(max-width: 730px) 100vw, 730px"
                    />
                                      <div className="absolute inset-0 bg-black/15 transition-colors duration-500 hover:bg-black/30"></div>
                  </div>
                
                  <div className="absolute inset-0 flex items-center justify-center z-[4] pointer-events-none">
                    <div className="relative inline-flex items-center justify-center w-[100px] h-[100px] text-white transition-colors duration-500">
                      <span className="absolute inset-0 border-2 border-white/40 rounded-full transition-opacity duration-500"></span>
                      <span className="text-[32px] transition-transform duration-500">
                        ▶
                      </span>
                    </div>
                  </div>
              
                  <a
                    className="absolute inset-0 z-[6]"
                    href={project.videoWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      handlePlayVideo(project.id);
                    }}
                  />
                </>
              ) : (
                <iframe
                  src={`${project.videoUrl}?autoplay=1&loop=0&mute=0&controls=1`}
                  allowFullScreen
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full"
                  title={project.title}
                />
              )}
            </div>

            <div className="mb-2.5">
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-0">
                {project.title}
              </h4>
            </div>

          
            <div className="text-left">
              <p className="text-gray-600 text-base leading-relaxed">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Divider />
    </>
  );
};


const Divider = () => {
  return (
    <div className="flex flex-col max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-[30px]">
      <hr className="w-full border-t border-black my-[15px]" />
    </div>
  );
};

export default VideoSection;