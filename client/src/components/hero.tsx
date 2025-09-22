import { ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePlayDemo = () => {
    // TODO: Implement demo audio player
    alert('Demo player would open here');
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero.png" 
          alt="DJ Bhuvi hero background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dj-dark/90 via-dj-dark/60 to-dj-primary/30"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="animate-fadeInUp">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            DJ Bhuvi
            
            <span className="gradient-text block" data-testid="hero-title-gradient">Indian & Western Beats Come Alive!</span>
          </h1>
        </div>
        
        <div className="animate-fadeIn" style={{animationDelay: '0.3s'}}>
          <p 
            className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed"
            data-testid="hero-subtitle"
          >
            Every event deserves a soundtrack that makes people dance, smile, and celebrate. DJ Bhuvi is a high-energy performer bringing the best of Indian and Western music to Pittsburgh's parties. Whether it's Bollywood, Tamil, Telugu, Malayalam, Punjabi, or Top 40 Western hits, she knows how to keep the crowd on their feet from start to finish.
          </p>
        </div>
        
        {/* <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-bounce-gentle" style={{animationDelay: '0.6s'}}>

          <Button 
            onClick={handlePlayDemo}
            variant="outline"
            className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 border border-white/20"
            data-testid="button-demo"
          >
            <Play className="mr-2 h-5 w-5" />
            Listen Demo Mix
          </Button>
        </div> */}
      </div>
      
      {/* Scroll indicator
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white text-2xl" data-testid="scroll-indicator" />
      </div> */}
    </section>
  );
}
