import { useState, useRef } from "react";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

const GallerySection = () => {
  const [activeCase, setActiveCase] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handleVideoInteraction = (play: boolean) => {
    setIsVideoPlaying(play);
    if (videoRef.current) {
      play ? videoRef.current.play() : videoRef.current.pause();
    }
  };

  const cases = [
    {
      src: "/gallery-orthodontic.jpg",
      title: "Orthodontic Treatment",
      description: "Complete smile transformation",
    },
    {
      src: "/gallery-2.jpg",
      title: "Severe Crowding Correction",
      description: "Advanced treatment results",
    },
    {
      src: "/gallery-3.jpg",
      title: "Professional Care",
      description: "Expert dental services",
    },
  ];

  return (
    <section id="gallery" className="py-20 md:py-28 dental-gradient-subtle overflow-hidden relative">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollAnimationWrapper className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-light mb-6">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary font-semibold text-sm tracking-wide uppercase">
              Our Results
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Before & <span className="text-gradient">After</span>
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Witness the incredible transformations we've achieved for our patients through expert dental care.
          </p>
        </ScrollAnimationWrapper>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-16">
          {cases.map((item, index) => (
            <ScrollAnimationWrapper key={index} animation="scale" delay={index * 100}>
              <div
                className="group relative cursor-pointer"
                onMouseEnter={() => setActiveCase(index)}
                onMouseLeave={() => setActiveCase(null)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-card glow-border">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className={`transform transition-all duration-500 ${activeCase === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-80'}`}>
                      <span className="inline-block px-3 py-1 rounded-full glass-card-light text-primary text-xs font-medium mb-3">
                        Case Study
                      </span>
                      <h3 className="text-foreground text-xl md:text-2xl font-bold mb-2">
                        {item.title}
                      </h3>
                      <p className={`text-muted-foreground text-sm transition-all duration-500 ${activeCase === index ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'} overflow-hidden`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Hover Border Effect */}
                  <div className={`absolute inset-0 rounded-2xl border-2 transition-all duration-500 ${activeCase === index ? 'border-primary animate-pulse-glow' : 'border-transparent'}`} />
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>

        {/* Clinic Tour Video */}
        <ScrollAnimationWrapper delay={200}>
          <div className="relative">
            {/* Video Label */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">Clinic Tour</h3>
                <p className="text-muted-foreground mt-1">Take a virtual tour of our modern facility</p>
              </div>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${isVideoPlaying ? 'bg-primary text-primary-foreground' : 'glass-card-light text-muted-foreground'}`}>
                <div className={`w-2 h-2 rounded-full ${isVideoPlaying ? 'bg-primary-foreground animate-pulse' : 'bg-muted-foreground'}`} />
                <span className="text-sm font-medium">{isVideoPlaying ? 'Playing' : 'Hover to play'}</span>
              </div>
            </div>

            {/* Video Container */}
            <div 
              className="relative rounded-2xl overflow-hidden glass-card cursor-pointer group glow-box"
              onMouseEnter={() => handleVideoInteraction(true)}
              onMouseLeave={() => handleVideoInteraction(false)}
            >
              <video
                ref={videoRef}
                src="/clinic-video.mp4"
                muted
                loop
                playsInline
                poster="/gallery-3.jpg"
                className="w-full aspect-video object-cover transition-all duration-700 group-hover:scale-105"
              />
              
              {/* Video Overlay */}
              <div className={`absolute inset-0 bg-background/50 transition-opacity duration-500 ${isVideoPlaying ? 'opacity-0' : 'opacity-100'}`} />
              
              {/* Play Indicator */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isVideoPlaying ? 'opacity-0 scale-150' : 'opacity-100 scale-100'}`}>
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full glass-card flex items-center justify-center group-hover:scale-110 transition-transform duration-300 animate-pulse-glow">
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-primary ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
            </div>
          </div>
        </ScrollAnimationWrapper>

        {/* Stats Bar */}
        <ScrollAnimationWrapper delay={300}>
          <div className="grid grid-cols-3 gap-4 mt-12 p-6 md:p-8 glass-card rounded-2xl">
            {[
              { value: "500+", label: "Successful Cases" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "15+", label: "Years Experience" }
            ].map((stat, index) => (
              <div key={index} className={`text-center ${index === 1 ? 'border-x border-border/30' : ''}`}>
                <p className="text-3xl md:text-4xl font-bold text-gradient">{stat.value}</p>
                <p className="text-muted-foreground text-sm md:text-base mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
};

export default GallerySection;
