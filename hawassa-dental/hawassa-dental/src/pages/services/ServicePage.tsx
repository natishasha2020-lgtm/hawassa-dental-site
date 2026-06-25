import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SERVICES, type ServiceData } from "@/data/services";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

interface Props {
  service: ServiceData;
}

export default function ServicePage({ service }: Props) {
  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden bg-primary">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-white -translate-x-1/4 translate-y-1/4" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            {/* Breadcrumb */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-white/60 text-sm mb-10"
            >
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/#services" className="hover:text-white transition-colors">Services</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">{service.title}</span>
            </motion.nav>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-3xl"
            >
              <motion.div
                variants={fadeInUp}
                className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-8"
              >
                <Icon className="w-8 h-8 text-white" />
              </motion.div>
              <motion.p variants={fadeInUp} className="text-accent font-semibold uppercase tracking-widest text-sm mb-4">
                Our Services
              </motion.p>
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                {service.title}
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-xl text-white/80 leading-relaxed mb-10 max-w-2xl">
                {service.tagline}
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="rounded-full text-lg px-8 h-14 bg-accent text-white hover:bg-accent/90 shadow-lg"
                  asChild
                >
                  <a href="/#book">Book a Consultation</a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full text-lg px-8 h-14 border-white/30 text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <a href="tel:0904959697" className="flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Call Us Today
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-[0]">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] lg:h-[100px] fill-background">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,112.55,189.7,98.3,235.27,87.27,279.28,73.1,321.39,56.44Z" />
            </svg>
          </div>
        </section>

        {/* WHAT IS IT */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={stagger}
              >
                <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold text-primary mb-6 tracking-tight">
                  About {service.title}
                </motion.h2>
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {service.whatIsIt}
                </motion.p>
                <motion.ul variants={stagger} className="space-y-4">
                  {service.benefits.map((benefit, i) => (
                    <motion.li key={i} variants={fadeInUp} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                      <span className="text-primary font-medium">{benefit}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* TREATMENTS */}
        <section className="py-24 bg-primary/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4 tracking-tight">
                Treatments We Offer
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive {service.title.toLowerCase()} procedures delivered by our specialist team.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {service.treatments.map((treatment, i) => (
                <motion.div key={i} variants={fadeInUp}>
                  <Card className="h-full border-none shadow-md hover:shadow-xl transition-all rounded-3xl group">
                    <CardContent className="p-8">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent transition-colors">
                        <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold text-primary mb-3">{treatment.name}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">{treatment.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-4 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to know about {service.title.toLowerCase()}.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <Accordion type="single" collapsible className="space-y-4">
                {service.faqs.map((faq, i) => (
                  <motion.div key={i} variants={fadeInUp}>
                    <AccordionItem value={`faq-${i}`} className="border border-border/50 rounded-2xl px-6 shadow-sm bg-background">
                      <AccordionTrigger className="text-left font-semibold text-primary hover:text-accent hover:no-underline py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>

        {/* OTHER SERVICES */}
        <section className="py-24 bg-primary/5">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">Explore Our Other Services</h2>
              <p className="text-muted-foreground">Comprehensive care under one roof.</p>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {SERVICES.filter((s) => s.slug !== service.slug).map((s, i) => {
                const OtherIcon = s.icon;
                return (
                  <motion.div key={i} variants={fadeInUp}>
                    <Link href={`/services/${s.slug}`}>
                      <Card className="border-none shadow-sm hover:shadow-lg transition-all rounded-2xl cursor-pointer group">
                        <CardContent className="p-6 flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                            <OtherIcon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                          </div>
                          <div>
                            <h3 className="font-bold text-primary group-hover:text-accent transition-colors">{s.title}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-1">{s.tagline}</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto group-hover:text-accent transition-colors" />
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-24 bg-accent relative overflow-hidden">
          <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-10" />
          <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl lg:text-6xl font-bold text-primary mb-6 tracking-tight">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-primary/80 mb-10 font-medium">
                Book a consultation for {service.title.toLowerCase()} and take the first step towards exceptional dental health.
              </p>
              <Button
                size="lg"
                className="rounded-full text-xl px-10 h-16 shadow-xl hover:shadow-2xl transition-all hover:scale-105 bg-primary text-white hover:bg-primary/90"
                asChild
              >
                <a href="/#book">Book Your Appointment Now</a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
