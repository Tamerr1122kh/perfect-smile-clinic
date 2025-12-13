import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useMousePosition } from "@/hooks/useScrollAnimation";

const HeroSection = () => {
  const mousePosition = useMousePosition();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image on the right */}
      <div 
        className="absolute top-0 right-0 w-[60%] h-full"
        style={{
          backgroundImage: `url('/clinic-hero-new.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Left side solid background for text */}
      <div className="absolute top-0 left-0 w-[45%] h-full bg-[hsl(200_60%_98%)]" />
      
      {/* Professional blend transition */}
      <div 
        className="absolute top-0 left-[45%] w-[15%] h-full"
        style={{
          background: 'linear-gradient(to right, hsl(200 60% 98%) 0%, hsl(200 60% 98% / 0.85) 25%, hsl(200 60% 98% / 0.5) 50%, hsl(200 60% 98% / 0.15) 75%, transparent 100%)',
        }}
      />

      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center px-4 md:px-8">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-light mb-6 animate-fade-in-up glow-border">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground/80">Trusted Dental Care</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in-up animation-delay-100">
              <span className="font-script text-5xl md:text-6xl lg:text-7xl text-gradient glow-text pr-4">Perfect Smile</span>
              <br />
              <span className="text-brand-secondary text-2xl md:text-3xl lg:text-4xl">Dental Clinic</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in-up animation-delay-200 leading-relaxed">
              Your trusted partner for dental care and a brighter smile. Experience gentle, professional dentistry with Dr. Rami Zarzour.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-300">
              <Button
                variant="hero"
                size="xl"
                onClick={() => scrollToSection("#booking")}
                className="group shine-effect"
              >
                Book an Appointment
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="hero-outline"
                size="xl"
                onClick={() => scrollToSection("#contact")}
                className="hover-glow"
              >
                Contact Us
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border/30 animate-fade-in-up animation-delay-400">
              {[
                { value: "15+", label: "Years Experience" },
                { value: "500+", label: "Happy Patients" },
                { value: "98%", label: "Satisfaction" }
              ].map((stat, index) => (
                <div key={index} className="group cursor-default">
                  <p className="text-3xl md:text-4xl font-bold text-gradient group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Empty right column - background image covers this area */}
          <div className="hidden lg:block" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
