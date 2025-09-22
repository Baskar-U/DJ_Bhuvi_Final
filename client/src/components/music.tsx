export function Music() {
  const genres = [
    "🎬 Bollywood Hits & Remixes",
    "💃 Tamil, Telugu & Malayalam Superhits",
    "🥁 Punjabi & Bhangra Beats",
    "🎤 Hip-Hop, R&B & Pop",
    "🎧 EDM, House & Dance Music",
    "🎷 Old-School Classics with Modern Twists"
  ];

  

  return (
    <section id="music" className="py-16 bg-dj-card-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text" data-testid="music-title">
            Her Style & Music
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto" data-testid="music-subtitle">
            DJ Bhuvi is known for her unique ability to blend genres seamlessly. Expect a mix of:
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/her.png" 
              alt="DJ Bhuvi mixing music and creating amazing vibes" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-music-celebration"
            />
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-white" data-testid="genres-title">
                Music Genres
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {genres.map((genre, index) => (
                  <div 
                    key={index}
                    className={`bg-dj-dark p-4 rounded-xl border-l-4 ${
                      index % 2 === 0 ? 'border-dj-primary' : 'border-dj-secondary'
                    }`}
                    data-testid={`genre-${index}`}
                  >
                    <span className="text-white font-medium">{genre}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-gray-300 text-lg">
                She creates custom playlists for every event and is always open to requests, ensuring every guest feels included.
              </p>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
