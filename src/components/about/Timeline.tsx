"use client";

import { motion } from "framer-motion";

export default function Timeline() {
  const milestones = [
    {
      year: "2015",
      title: "The Journey Begins",
      description: "Started the artistic journey with a passion for transforming natural beauty into editorial elegance."
    },
    {
      year: "2018",
      title: "500+ Happy Brides",
      description: "Achieved the milestone of styling over 500 brides, establishing Glamwave as a trusted name in luxury bridal makeup."
    },
    {
      year: "2022",
      title: "Luxury Studio Launch",
      description: "Opened the doors to our premium digital and physical showroom, offering an unparalleled bridal experience."
    },
    {
      year: "2026",
      title: "Glamwave Academy",
      description: "Launched the professional academy to train the next generation of elite makeup artists in signature Glamwave techniques."
    }
  ];

  return (
    <section className="py-24 bg-[var(--color-brand-primary)]">
      <div className="container mx-auto px-6 max-w-4xl">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-sans text-[var(--color-brand-secondary)] uppercase tracking-[0.3em] text-[10px] mb-4"
          >
            The Legacy
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-4xl text-[var(--color-brand-text)]"
          >
            Our Journey
          </motion.h2>
        </div>

        <div className="relative border-l border-[var(--color-brand-secondary)]/20 ml-4 md:ml-0 md:border-l-0">
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[var(--color-brand-secondary)]/20 -translate-x-1/2" />
          
          <div className="space-y-16">
            {milestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={{
                    visible: { opacity: 1 },
                    hidden: { opacity: 0 }
                  }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  
                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${isEven ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                    <motion.div
                      variants={{
                        visible: { opacity: 1, x: 0 },
                        hidden: { opacity: 0, x: isEven ? 50 : -50 }
                      }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="bg-white p-8 shadow-sm border border-[var(--color-brand-text)]/5 hover:border-[var(--color-brand-secondary)]/50 transition-colors group"
                      data-cursor="hover"
                    >
                      <h3 className="font-serif text-2xl text-[var(--color-brand-text)] mb-2 group-hover:text-[var(--color-brand-secondary)] transition-colors">
                        {milestone.title}
                      </h3>
                      <p className="font-sans text-xs leading-relaxed text-[var(--color-brand-text)]/70">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-[-5px] md:left-1/2 top-0 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 flex items-center justify-center">
                    <motion.div 
                      variants={{
                        visible: { scale: 1, backgroundColor: "var(--color-brand-secondary)" },
                        hidden: { scale: 0, backgroundColor: "transparent" }
                      }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="w-3 h-3 rounded-full border border-white relative z-10 shadow-[0_0_15px_var(--color-brand-secondary)]"
                    />
                  </div>

                  {/* Year Display */}
                  <div className={`absolute top-0 md:top-1/2 md:-translate-y-1/2 ${isEven ? 'left-8 md:left-auto md:right-[calc(50%+4rem)]' : 'left-8 md:left-[calc(50%+4rem)]'}`}>
                    <motion.span 
                      variants={{
                        visible: { opacity: 1, filter: "blur(0px)" },
                        hidden: { opacity: 0, filter: "blur(10px)" }
                      }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="font-serif text-4xl md:text-5xl text-[var(--color-brand-secondary)]/20 font-bold"
                    >
                      {milestone.year}
                    </motion.span>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
