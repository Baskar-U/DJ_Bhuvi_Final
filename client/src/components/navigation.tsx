import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-4 left-4 right-4 z-50 rounded-full bg-dj-dark/20 backdrop-blur-lg border border-white/10 shadow-lg hidden md:block">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 
              className="text-2xl font-bold gradient-text cursor-pointer" 
              onClick={() => scrollToSection('hero')}
              data-testid="nav-logo"
            >
              
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('hero')} 
                className="hover:text-dj-primary transition-colors"
                data-testid="nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('events')} 
                className="hover:text-dj-primary transition-colors"
                data-testid="nav-events"
              >
                Events
              </button>
              <button 
                onClick={() => scrollToSection('music')} 
                className="hover:text-dj-primary transition-colors"
                data-testid="nav-music"
              >
                Music
              </button>
              <button 
                onClick={() => scrollToSection('gallery')} 
                className="hover:text-dj-primary transition-colors"
                data-testid="nav-gallery"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')} 
                className="hover:text-dj-primary transition-colors"
                data-testid="nav-testimonials"
              >
                Reviews
              </button>

            </div>
          </div>


        </div>


      </div>
    </nav>

      {/* Mobile Navigation - Only Burger Menu */}
      <nav className="fixed top-4 right-4 z-50 md:hidden">
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsOpen(!isOpen)}
            className="bg-dj-dark/20 backdrop-blur-lg border border-white/10 rounded-full p-2"
            data-testid="nav-mobile-toggle"
          >
            {isOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
          </Button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="absolute top-12 right-0 bg-dj-dark/30 backdrop-blur-lg rounded-2xl border border-white/10 shadow-lg min-w-48">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('hero')} 
                className="block w-full text-left px-3 py-2 hover:text-dj-primary transition-colors text-white"
                data-testid="nav-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('events')} 
                className="block w-full text-left px-3 py-2 hover:text-dj-primary transition-colors text-white"
                data-testid="nav-mobile-events"
              >
                Events
              </button>
              <button 
                onClick={() => scrollToSection('music')} 
                className="block w-full text-left px-3 py-2 hover:text-dj-primary transition-colors text-white"
                data-testid="nav-mobile-music"
              >
                Music
              </button>
              <button 
                onClick={() => scrollToSection('gallery')} 
                className="block w-full text-left px-3 py-2 hover:text-dj-primary transition-colors text-white"
                data-testid="nav-mobile-gallery"
              >
                Gallery
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')} 
                className="block w-full text-left px-3 py-2 hover:text-dj-primary transition-colors text-white"
                data-testid="nav-mobile-testimonials"
              >
                Reviews
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
