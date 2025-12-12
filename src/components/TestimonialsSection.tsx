import { Star, Quote } from "lucide-react";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Amany Salloom",
      treatment: "Google Review",
      rating: 5,
      text: "I was hesitant to try the clinic, but after the first experience, I decided to complete all my sessions there. Everything was excellent, from the cleanliness of the clinic to the perfection of everything, literally.",
      initial: "A",
    },
    {
      name: "Tamara Ashkar",
      treatment: "Google Review",
      rating: 5,
      text: "A very beautiful and clean clinic, everything is well organized, the staff are polite and professional. The prices are reasonable. I really enjoyed the experience.",
      initial: "T",
    },
    {
      name: "Mariam Issam",
      treatment: "Google Review",
      rating: 5,
      text: "Very neat and well-done work. I will definitely try it again. 😍",
      initial: "M",
    },
    {
      name: "Rayan Atlab",
      treatment: "Google Review",
      rating: 5,
      text: "أفضل واشطر دكتور الله يعطيك العافية",
      initial: "R",
    },
    {
      name: "Samah Daher",
      treatment: "Google Review",
      rating: 5,
      text: "احلا شغل و افضل عياده",
      initial: "S",
    },
    {
      name: "Nasura",
      treatment: "Google Review",
      rating: 5,
      text: "دكتور رامي من افضل و امهر الدكاتره لي تعاملت معهم ، بشرحلك الحالة بالتفصيل و محترم جدا . العياده جدا نظيفة ، المعدات معقمة ، والعمل أكثر من رائع و متقن.",
      initial: "N",
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <ScrollAnimationWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full glass-card-light text-primary text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our <span className="text-gradient">Patients Say</span>
          </h2>
          <p className="text-muted-foreground">
            Don't just take our word for it. Here's what our happy patients have to say about their experience.
          </p>
        </ScrollAnimationWrapper>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollAnimationWrapper key={index} animation="scale" delay={index * 100}>
              <div className="group glass-card p-6 hover-lift h-full shine-effect">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                <Quote className="w-8 h-8 text-primary/30 mb-2" />

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                  <div className="w-12 h-12 rounded-full dental-gradient flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="text-primary-foreground font-bold text-lg">
                      {testimonial.initial}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-primary">{testimonial.treatment}</p>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>

        {/* More Reviews Link */}
        <ScrollAnimationWrapper className="text-center mt-10" delay={600}>
          <p className="text-muted-foreground">
            ...and many more happy patients!{" "}
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary font-semibold link-underline"
            >
              See all reviews on Google →
            </a>
          </p>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
};

export default TestimonialsSection;
