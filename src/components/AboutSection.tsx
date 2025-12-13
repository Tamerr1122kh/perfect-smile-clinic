import { Award, GraduationCap, Heart, Clock } from "lucide-react";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

const AboutSection = () => {
  const qualifications = [
    {
      icon: GraduationCap,
      title: "Doctor of Dental Surgery",
      subtitle: "(Orthodontic Specialist)",
      description: "Advanced degree in dental medicine",
    },
    {
      icon: Award,
      title: "Board Certified",
      description: "Recognized dental excellence",
    },
    {
      icon: Clock,
      title: "15+ Years Experience",
      description: "Trusted by thousands",
    },
    {
      icon: Heart,
      title: "Patient-Centered Care",
      description: "Your comfort comes first",
    },
  ];

  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[150px] -translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <ScrollAnimationWrapper animation="fade-left">
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden glow-box">
                <img
                  src="/doctor-rami.jpg"
                  alt="Dr. Rami Zarzour - Professional Dentist"
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-card p-4">
                    <p className="font-script text-2xl text-foreground">Dr. Rami Zarzour</p>
                    <p className="text-primary text-sm">Lead Dentist & Founder</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-3xl border border-primary/20" />
              <div className="absolute -z-10 -bottom-8 -right-8 w-full h-full rounded-3xl border border-primary/10" />
            </div>
          </ScrollAnimationWrapper>

          {/* Content */}
          <ScrollAnimationWrapper animation="fade-right" delay={200}>
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full glass-card-light text-primary text-sm font-medium mb-4">
                About the Doctor
              </span>
              
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Meet <span className="text-gradient">Dr. Rami Zarzour</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">(Experienced Orthodontist)</p>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Dr. Rami Zarzour is an experienced dentist specializing in cosmetic and restorative dentistry. 
                With over 15 years of dedicated practice across Saudi Arabia, Dubai, and the United States, 
                he has transformed thousands of smiles using the latest techniques and state-of-the-art technology.
              </p>
              
              <p className="text-muted-foreground mb-8 leading-relaxed">
                His international experience has equipped him with diverse expertise and a global perspective on dental care. 
                Dr. Zarzour's patient-first approach ensures that every visit is comfortable, informative, and tailored 
                to your unique dental needs. From routine cleanings to complex cosmetic procedures, 
                he is committed to helping you achieve and maintain your perfect smile.
              </p>

              {/* Qualification Cards */}
              <div className="grid grid-cols-2 gap-4">
                {qualifications.map((qual, index) => (
                  <div
                    key={qual.title}
                    className="glass-card p-4 hover-lift group cursor-default"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <qual.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <h3 className="font-semibold text-foreground text-sm mb-0.5">{qual.title}</h3>
                    {qual.subtitle && <p className="text-xs text-primary mb-1">{qual.subtitle}</p>}
                    <p className="text-xs text-muted-foreground">{qual.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
