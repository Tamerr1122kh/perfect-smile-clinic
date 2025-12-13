import { 
  Sparkles, 
  Smile, 
  Settings, 
  CircleDot, 
  Palette, 
  Shield, 
  Heart, 
  Baby 
} from "lucide-react";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

const ServicesSection = () => {
  const services = [
    {
      icon: Settings,
      title: "Braces & Orthodontics",
      description: "Straighten your teeth with modern braces or clear aligners.",
    },
    {
      icon: Smile,
      title: "Teeth Whitening",
      description: "Advanced whitening treatments to brighten your smile by several shades.",
    },
    {
      icon: Sparkles,
      title: "Dental Cleaning & Polishing",
      description: "Professional cleaning to remove plaque, tartar, and stains for a healthier smile.",
    },
    {
      icon: CircleDot,
      title: "Dental Implants",
      specialist: "(Surgeon Specialist)",
      description: "Permanent tooth replacement solutions that look and feel natural.",
    },
    {
      icon: Palette,
      title: "Cosmetic Dentistry",
      description: "Veneers, bonding, and smile makeovers for your dream smile.",
    },
    {
      icon: Shield,
      title: "Fillings & Restorations",
      description: "Tooth-colored fillings and restorations to repair damaged teeth.",
    },
    {
      icon: Heart,
      title: "Root Canal Treatment",
      specialist: "(Endodontic Specialist)",
      description: "Pain-free root canal therapy to save infected teeth.",
    },
    {
      icon: Baby,
      title: "Pediatric Dentistry",
      specialist: "(Pediatric Specialist)",
      description: "Gentle dental care specially designed for children.",
    },
  ];

  return (
    <section id="services" className="section-padding dental-gradient-subtle relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <ScrollAnimationWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass-card-light text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive <span className="text-gradient">Dental Care</span>
          </h2>
          <p className="text-muted-foreground">
            We offer a full range of dental services to keep your smile healthy and beautiful.
          </p>
        </ScrollAnimationWrapper>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ScrollAnimationWrapper
              key={service.title}
              animation="scale"
              delay={index * 75}
            >
              <div className="group glass-card p-6 hover-lift h-full glow-border shine-effect">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110">
                  <service.icon className="w-7 h-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                {service.specialist && (
                  <p className="text-xs text-primary mb-2">{service.specialist}</p>
                )}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
