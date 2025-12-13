import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+961 79 072 123",
      href: "https://wa.me/96179072123",
    },
    {
      icon: Mail,
      label: "Email",
      value: "Perfectsmile961@gmail.com",
      href: "mailto:Perfectsmile961@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+961 76 886 777",
      href: "tel:+96176886777",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "JF7F+6G8, Mazboud 5677",
      href: "#map",
    },
  ];

  const openingHours = [
    { day: "Monday", hours: "9 AM – 6 PM" },
    { day: "Tuesday", hours: "9 AM – 6 PM" },
    { day: "Wednesday", hours: "9 AM – 6 PM" },
    { day: "Thursday", hours: "9 AM – 6 PM" },
    { day: "Friday", hours: "9 AM – 6 PM" },
    { day: "Saturday", hours: "10 AM – 4 PM" },
    { day: "Sunday", hours: "Closed" },
  ];

  return (
    <section id="contact" className="section-padding dental-gradient-subtle relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <ScrollAnimationWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass-card-light text-primary text-sm font-medium mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground">
            Have questions? We're here to help. Reach out to us through any of these channels.
          </p>
        </ScrollAnimationWrapper>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info & Hours */}
          <div className="space-y-6">
            {/* Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <ScrollAnimationWrapper key={info.label} animation="fade-left" delay={index * 100}>
                  <a
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 glass-card hover-lift group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors duration-300">{info.value}</p>
                    </div>
                  </a>
                </ScrollAnimationWrapper>
              ))}
            </div>

            {/* Opening Hours */}
            <ScrollAnimationWrapper animation="fade-left" delay={400}>
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">Opening Hours</h3>
                </div>
                <div className="space-y-3">
                  {openingHours.map((schedule) => (
                    <div key={schedule.day} className="flex justify-between items-center py-2 border-b border-border/30 last:border-0">
                      <span className="text-muted-foreground">{schedule.day}</span>
                      <span className={`font-medium ${schedule.hours === 'Closed' ? 'text-destructive' : 'text-foreground'}`}>
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* WhatsApp CTA */}
            <ScrollAnimationWrapper animation="fade-left" delay={500}>
              <Button
                variant="whatsapp"
                size="lg"
                className="w-full shine-effect"
                onClick={() => window.open("https://wa.me/96179072123", "_blank")}
              >
                <MessageCircle className="w-5 h-5" />
                Chat with Us on WhatsApp
              </Button>
            </ScrollAnimationWrapper>
          </div>

          {/* Map */}
          <ScrollAnimationWrapper animation="fade-right" delay={200}>
            <div id="map" className="glass-card overflow-hidden h-full min-h-[400px] glow-border">
              <iframe
                src="https://maps.google.com/maps?q=JF7F%2B6G8%2C+Mazboud%2C+Lebanon&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic Location"
                className="opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </ScrollAnimationWrapper>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
