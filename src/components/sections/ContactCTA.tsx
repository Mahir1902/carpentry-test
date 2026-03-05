"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Script from "next/script";
import { Phone, Mail, MapPin, CheckCircle2, Clock } from "lucide-react";

export default function ContactCTA() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="relative section-padding bg-[#F2F6FA] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-8">
        <Image
          src="/images/487731976_17917690386079685_960950627542362753_n.jpg"
          alt=""
          fill
          aria-hidden="true"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#F2F6FA]/88" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[#1B5C8A] text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0D2D45] mb-5 leading-tight">
              Ready to Start
              <br />
              <span className="gradient-gold">Your Project?</span>
            </h2>
            <div className="gold-line mb-6" />
            <p className="text-[#5B7A90] text-base leading-relaxed mb-8">
              Fill in the quick form and we&apos;ll call you back at your preferred time —
              no pressure, no obligation. Or call us directly right now.
            </p>

            {/* Contact details */}
            <div className="space-y-4 mb-8">
              {/* Phone prominent */}
              <a
                href="tel:+61400000000"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-[#1B5C8A] rounded-sm flex items-center justify-center group-hover:bg-[#134872] transition-colors duration-200 shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-[#1B5C8A] text-xl font-bold group-hover:text-[#134872] transition-colors">
                    0400 000 000
                  </div>
                  <div className="text-[#5B7A90] text-xs">Mon–Fri 7am–5pm · Sat 8am–2pm</div>
                </div>
              </a>

              <a
                href="mailto:Ali@framedupcarpentry.com.au"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-white border border-[#D0DDE8] rounded-sm flex items-center justify-center group-hover:border-[#1B5C8A]/40 transition-colors duration-200 shrink-0">
                  <Mail className="w-5 h-5 text-[#1B5C8A]" />
                </div>
                <div>
                  <div className="text-[#0D2D45] font-semibold group-hover:text-[#1B5C8A] transition-colors text-sm">
                    Ali@framedupcarpentry.com.au
                  </div>
                  <div className="text-[#5B7A90] text-xs">We reply within 4 business hours</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white border border-[#D0DDE8] rounded-sm flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#1B5C8A]" />
                </div>
                <div>
                  <div className="text-[#0D2D45] font-semibold text-sm">Serving Greater Sydney</div>
                  <div className="text-[#5B7A90] text-xs">
                    Sydney · Parramatta · North Shore · Inner West · Hills District · Western Sydney
                  </div>
                </div>
              </div>
            </div>

            {/* Urgency + guarantee */}
            <div className="flex items-start gap-3 bg-[#1B5C8A]/8 border border-[#1B5C8A]/20 rounded-sm p-4 mb-4">
              <Clock className="w-5 h-5 text-[#1B5C8A] shrink-0 mt-0.5" />
              <p className="text-sm text-[#5B7A90]">
                <span className="text-[#0D2D45] font-semibold">Currently booking April–May projects. </span>
                Contact us now to secure your spot before we fill up.
              </p>
            </div>

            <div className="flex items-start gap-3 bg-[#1B5C8A]/8 border border-[#1B5C8A]/20 rounded-sm p-4">
              <CheckCircle2 className="w-5 h-5 text-[#1B5C8A] shrink-0 mt-0.5" />
              <p className="text-sm text-[#5B7A90]">
                <span className="text-[#0D2D45] font-semibold">100% satisfaction guarantee. </span>
                We don&apos;t consider a job done until you&apos;re completely happy with the result.
              </p>
            </div>
          </motion.div>

          {/* Right: GHL Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white border border-[#D0DDE8] rounded-sm overflow-hidden">
              <iframe
                src="https://api.webl4b.com/widget/form/Ha3jhHFt1FcZ1OK5EaXh"
                style={{ width: "100%", height: "852px", border: "none" }}
                id="inline-Ha3jhHFt1FcZ1OK5EaXh"
                data-layout="{'id':'INLINE'}"
                data-trigger-type="alwaysShow"
                data-trigger-value=""
                data-activation-type="alwaysActivated"
                data-activation-value=""
                data-deactivation-type="neverDeactivate"
                data-deactivation-value=""
                data-form-name="Contact Form"
                data-height="852"
                data-layout-iframe-id="inline-Ha3jhHFt1FcZ1OK5EaXh"
                data-form-id="Ha3jhHFt1FcZ1OK5EaXh"
                title="Contact Form"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <Script src="https://api.webl4b.com/js/form_embed.js" strategy="afterInteractive" />
    </section>
  );
}
