import React from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  Clock, 
  Stethoscope, 
  ShieldCheck, 
  Heart, 
  Award, 
  Smile, 
  Sparkles, 
  Syringe, 
  Baby, 
  Activity,
  Star,
  ArrowRight
} from "lucide-react";
import { SERVICES } from "@/data/services";
import CommentsSection from "@/components/CommentsSection";
import MapSection from "@/components/MapSection";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden bg-primary/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="max-w-2xl"
              >
                <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-primary font-medium text-sm mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  Accepting New Patients
                </motion.div>
                <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-bold text-primary leading-[1.1] mb-6 tracking-tight">
                  Your Dream Smile Starts at Hawassa Specialty Dental Clinic
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                  Comprehensive dental care delivered by specialist clinicians in Hawassa. We combine world-class expertise with a warm, human approach.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="rounded-full text-lg px-8 h-14 shadow-lg hover:shadow-xl transition-all w-full sm:w-auto" asChild>
                    <a href="#book">Book Appointment</a>
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full text-lg px-8 h-14 w-full sm:w-auto" asChild>
                    <a href="#services">Explore Services</a>
                  </Button>
                </motion.div>

                {/* Feature highlight boxes */}
                <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
                  <motion.div variants={fadeInUp} className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-border/50">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-primary leading-tight">Specialist Care</span>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-border/50">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-primary leading-tight">Open 6 Days a Week</span>
                  </motion.div>
                  <motion.div variants={fadeInUp} className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-border/50 col-span-2 md:col-span-1">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold text-primary leading-tight">Modern Equipment</span>
                  </motion.div>
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative lg:h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <img 
                  src="/hero-dentist.png" 
                  alt="Professional dentist in modern clinic" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
              </motion.div>
            </div>
          </div>
          
          {/* Subtle wave divider */}
          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0]">
            <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] lg:h-[100px] text-white fill-current">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,112.55,189.7,98.3,235.27,87.27,279.28,73.1,321.39,56.44Z"></path>
            </svg>
          </div>
        </section>

        {/* ABOUT & STATS SECTION */}
        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold text-primary mb-6 tracking-tight">
                Excellence in Every Smile
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
                Hawassa Specialty Dental Clinic is where trust meets clinical excellence. We serve families, professionals, and patients seeking specialized dental care in the Hawassa region. Our mission is to provide world-class, comfortable dentistry that enhances your health and confidence.
              </motion.p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12"
            >
              {[
                { value: "15+", label: "Years Experience" },
                { value: "12", label: "Specialist Clinicians" },
                { value: "20k+", label: "Patients Treated" },
                { value: "6", label: "Days a Week" }
              ].map((stat, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="text-center p-6 rounded-3xl bg-primary/5">
                  <div className="text-4xl lg:text-5xl font-bold text-accent mb-2">{stat.value}</div>
                  <div className="text-sm font-semibold text-primary uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-24 bg-primary/5 relative">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6 tracking-tight">Our Specialized Services</h2>
              <p className="text-lg text-muted-foreground">Comprehensive care under one roof. From routine check-ups to advanced oral surgery.</p>
            </div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {SERVICES.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <motion.div key={idx} variants={fadeInUp}>
                    <Link href={`/services/${service.slug}`}>
                      <Card className="h-full border-none shadow-md hover:shadow-xl transition-shadow rounded-3xl overflow-hidden group cursor-pointer">
                        <CardContent className="p-8 flex flex-col h-full">
                          <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                            <Icon className="w-7 h-7" />
                          </div>
                          <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                          <p className="text-muted-foreground leading-relaxed flex-1">{service.heroDescription}</p>
                          <div className="flex items-center gap-2 mt-6 text-accent font-semibold text-sm group-hover:gap-3 transition-all">
                            Learn More <ArrowRight className="w-4 h-4" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
              >
                <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold text-primary mb-6 tracking-tight">
                  Why Choose Hawassa Specialty?
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-12">
                  We've built our clinic around your comfort, safety, and results. Experience dentistry that puts you first.
                </motion.p>

                <div className="space-y-8">
                  {[
                    { title: "Expert Specialists", icon: Award, desc: "Our team includes highly trained specialists in various dental disciplines." },
                    { title: "Modern Equipment", icon: ShieldCheck, desc: "State-of-the-art diagnostic and treatment technology for precise care." },
                    { title: "Compassionate Care", icon: Heart, desc: "A warm, anxiety-free environment designed for your comfort." },
                    { title: "Affordable Pricing", icon: CheckCircle2, desc: "Premium quality care with transparent, accessible pricing structures." }
                  ].map((benefit, idx) => (
                    <motion.div key={idx} variants={fadeInUp} className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shrink-0 mt-1">
                        <benefit.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{benefit.title}</h4>
                        <p className="text-muted-foreground">{benefit.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="relative h-[500px] lg:h-[700px] rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <img 
                  src="/clinic-interior.png" 
                  alt="Modern dental clinic interior" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section id="team" className="py-24 bg-primary text-white">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 tracking-tight text-white">Meet Our Specialists</h2>
              <p className="text-lg text-white/80">World-class clinicians dedicated to your smile.</p>
            </div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                { name: "Dr. Aster Tadesse", role: "Lead General Dentist", img: "/team-1.png" },
                { name: "Dr. Dawit Bekele", role: "Orthodontist Specialist", img: "/team-2.png" },
                { name: "Dr. Sara Yohannes", role: "Maxillofacial Surgeon", img: "/team-3.png" }
              ].map((doc, idx) => (
                <motion.div key={idx} variants={fadeInUp} className="group cursor-pointer">
                  <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6">
                    <img src={doc.img} alt={doc.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{doc.name}</h3>
                  <p className="text-accent font-medium text-lg">{doc.role}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-24 bg-primary/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6 tracking-tight">Patient Stories</h2>
              <p className="text-lg text-muted-foreground">Don't just take our word for it. Here's what our community says.</p>
            </div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              {[
                { name: "Elias M.", text: "The most professional dental clinic I've visited in Hawassa. The staff is incredibly warm, and Dr. Aster made my root canal completely painless." },
                { name: "Mekdes A.", text: "I brought my 5-year-old here for her first checkup. They were so gentle and patient. Now she actually looks forward to visiting the dentist!" },
                { name: "Yared T.", text: "Got my Invisalign treatment done here with Dr. Dawit. The results are amazing, and the modern equipment they use is very impressive." }
              ].map((review, idx) => (
                <motion.div key={idx} variants={fadeInUp}>
                  <Card className="h-full rounded-3xl border-none shadow-md bg-white">
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-6 text-accent">
                        {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                      </div>
                      <p className="text-lg text-primary font-medium leading-relaxed mb-6 italic">"{review.text}"</p>
                      <p className="font-bold text-muted-foreground">— {review.name}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section id="book" className="py-24 bg-accent relative overflow-hidden">
          <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-10"></div>
          <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl lg:text-6xl font-bold text-primary mb-8 tracking-tight">Ready for a Healthier Smile?</h2>
              <p className="text-xl text-primary/80 mb-10 font-medium">Book your consultation today and take the first step towards exceptional dental health.</p>
              <Button
                size="lg"
                className="rounded-full text-xl px-10 h-16 shadow-xl hover:shadow-2xl transition-all hover:scale-105 bg-primary text-white hover:bg-primary/90"
                onClick={() => window.dispatchEvent(new Event("appointment:open"))}
              >
                Book Your Appointment Now
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <MapSection />
      <CommentsSection />
      <Footer />
    </div>
  );
}
