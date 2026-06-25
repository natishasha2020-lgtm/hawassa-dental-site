import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function MapSection() {
  return (
    <section id="location" className="py-24 bg-primary/4">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-primary font-semibold text-sm mb-4"
          >
            <MapPin className="w-4 h-4 text-accent" />
            Find Us
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl lg:text-5xl font-bold text-primary mb-4 tracking-tight"
          >
            Our Location
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-muted-foreground max-w-xl mx-auto"
          >
            Conveniently located at Admas Mall in Sidama Hawassa — easy to find, easy to reach.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Info Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
            className="space-y-4 lg:order-first"
          >
            {/* Address */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-2xl p-5 shadow-sm border border-border/30"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-primary mb-1">Address</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Admas Mall, Sidama<br />Hawassa, Ethiopia
                  </p>
                  <a
                    href="https://www.google.com/maps/search/Admas+Mall+Hawassa+Ethiopia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-accent font-semibold mt-2 hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Get Directions
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-2xl p-5 shadow-sm border border-border/30"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-primary mb-1">Phone</p>
                  <a
                    href="tel:0904959697"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
                  >
                    0904959697
                  </a>
                  <p className="text-xs text-muted-foreground mt-1">Tap to call directly</p>
                </div>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-2xl p-5 shadow-sm border border-border/30"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-primary mb-2">Opening Hours</p>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Monday – Saturday</span>
                      <span className="text-sm font-semibold text-primary">8:00 AM – 6:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Sunday</span>
                      <span className="text-sm font-semibold text-red-500">Closed</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs text-accent font-semibold">Accepting New Patients</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-2 rounded-3xl overflow-hidden shadow-lg border border-border/30 min-h-[360px]"
          >
            <iframe
              title="Hawassa Specialty Dental Clinic Location"
              width="100%"
              height="100%"
              style={{ minHeight: "360px", border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=Admas+Mall+Hawassa+Ethiopia&output=embed&z=16"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
