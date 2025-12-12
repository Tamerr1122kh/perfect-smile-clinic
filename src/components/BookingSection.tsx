import { useState } from "react";
import { Calendar, Clock, MessageCircle, Send, CheckCircle } from "lucide-react";

const BookingSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [treatment, setTreatment] = useState("");

  const today = new Date().toISOString().split('T')[0];
  const WEB3FORMS_ACCESS_KEY = "0960dc47-0fbb-41b1-9f8a-ab5cfb9737b7";

  const treatments = [
    "Dental Cleaning & Polishing",
    "Teeth Whitening",
    "Braces & Orthodontics",
    "Dental Implants",
    "Cosmetic Dentistry",
    "Fillings & Restorations",
    "Root Canal Treatment",
    "Pediatric Dentistry",
    "General Consultation",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `🦷 New Appointment Request from ${name}`,
          from_name: "Perfect Smile Dental Clinic Website",
          name: name,
          email: email,
          phone: phone,
          preferred_date: date,
          treatment: treatment,
          message: `
Patient Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred Date: ${date}
Treatment Requested: ${treatment}
          `.trim(),
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        setName("");
        setEmail("");
        setPhone("");
        setDate("");
        setTreatment("");
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        alert("Failed to send. Please try again or contact us via WhatsApp.");
      }
    } catch (error) {
      alert("Failed to send. Please try again or contact us via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hello! I'd like to book an appointment at Perfect Smile Dental Clinic.");
    window.open(`https://wa.me/96176886777?text=${message}`, "_blank");
  };

  return (
    <section id="booking" className="py-16 px-4 md:px-8 lg:px-16 lg:py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Book Now
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Schedule Your <span className="text-gradient">Appointment</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Take the first step towards a healthier, brighter smile. Book your appointment today 
              and experience personalized dental care at Perfect Smile Dental Clinic.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Flexible Scheduling</p>
                  <p className="text-sm text-muted-foreground">Choose a time that works for you</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-card rounded-xl border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Quick Response</p>
                  <p className="text-sm text-muted-foreground">We'll confirm within 24 hours</p>
                </div>
              </div>
            </div>

            <button 
              type="button"
              onClick={openWhatsApp} 
              className="inline-flex items-center gap-2 px-8 py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-[#22c55e] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </button>
          </div>

          {/* Right Form */}
          <div className="bg-card rounded-2xl border border-border/50 p-6 md:p-8 shadow-lg">
            <h3 className="text-xl font-semibold text-foreground mb-6">Request an Appointment</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="booking-name" className="block text-foreground mb-2 font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  id="booking-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-email" className="block text-foreground mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="booking-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    className="w-full h-12 px-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="booking-phone" className="block text-foreground mb-2 font-medium">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="booking-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+961 XX XXX XXX"
                    required
                    className="w-full h-12 px-4 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-date" className="block text-foreground mb-2 font-medium">
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="booking-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={today}
                  required
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="booking-treatment" className="block text-foreground mb-2 font-medium">
                  Treatment
                </label>
                <select
                  id="booking-treatment"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  required
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                >
                  <option value="">Select a treatment</option>
                  {treatments.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full h-12 rounded-xl font-medium text-white flex items-center justify-center gap-2 transition-colors ${
                  isSubmitted 
                    ? 'bg-green-500' 
                    : 'bg-primary hover:bg-primary/90'
                } disabled:opacity-50`}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Request Sent Successfully!
                  </>
                ) : isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
