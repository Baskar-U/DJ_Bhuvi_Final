import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useState, useRef } from "react";

export function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videos = [
    { src: "/2.mp4", title: "Wedding Reception Vibes", description: "Creating magical moments at wedding celebrations" },
    { src: "/3.mp4", title: "Birthday Party Energy", description: "High-energy performances for birthday celebrations" },
    { src: "/4.mp4", title: "Cultural Event Highlights", description: "Blending traditional and modern beats" }
  ];

  const handleVideoChange = (index: number) => {
    setActiveVideo(index);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      // Force the video to reload with the new source
      videoRef.current.load();
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="gallery" className="py-16 bg-dj-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Watch DJ Bhuvi in Action
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                          Experience the energy and passion that DJ Bhuvi brings to every event
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main Video Player */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video
                ref={videoRef}
                className="w-full h-auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                muted={isMuted}
              >
                <source src={videos[activeVideo].src} type="video/mp4" />
              </video>
              
              {/* Video Controls Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/50 backdrop-blur-sm rounded-lg p-3">
                <button
                  onClick={togglePlay}
                  className="bg-dj-primary hover:bg-dj-primary-hover text-white p-2 rounded-full transition-colors"
                >
                  {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                </button>
                <button
                  onClick={toggleMute}
                  className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
                >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
              </div>
            </div>
            
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-white mb-2">
                {videos[activeVideo].title}
              </h3>
              <p className="text-gray-300">
                {videos[activeVideo].description}
              </p>
            </div>
          </div>

          {/* Video Thumbnails */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">More Highlights</h3>
            {videos.map((video, index) => (
              <div
                key={index}
                onClick={() => handleVideoChange(index)}
                className={`cursor-pointer p-4 rounded-xl transition-all duration-300 ${
                  activeVideo === index
                    ? 'bg-dj-primary/20 border-2 border-dj-primary'
                    : 'bg-dj-dark/50 hover:bg-dj-dark/70 border-2 border-transparent'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="relative w-20 h-16 bg-dj-dark rounded-lg overflow-hidden flex-shrink-0">
                    <video
                      className="w-full h-full object-cover"
                      muted
                      onLoadedData={(e) => {
                        const video = e.target as HTMLVideoElement;
                        video.currentTime = 1; // Set to 1 second for thumbnail
                      }}
                    >
                      <source src={video.src} type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <Play size={16} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{video.title}</h4>
                    <p className="text-sm text-gray-400">{video.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

