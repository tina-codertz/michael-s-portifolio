import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { GraduationCap, Award, Users } from 'lucide-react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: GraduationCap, value: "15+", label: "Years of Teaching" },
    { icon: Users, value: "5,000+", label: "Students Mentored" },
    { icon: Award, value: "25+", label: "Academic Awards" }
  ];

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-semibold tracking-wide uppercase mb-2 block">
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Academic Journey
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
           {/* Image placeholder */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative"
                  >
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop"
                      alt="Dr. Michael Mdoe"
                      className="w-full h-full object-cover"
                    />
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/20 rounded-full blur-3xl -z-10" />
                  </motion.div>

                  {/* Biography */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-6"
            >
              <h3 className="text-2xl md:text-3xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Biography
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                With over 15 years of experience in higher education, I have dedicated my career 
                to helping students discover the transformative power of effective communication. 
                My approach combines classical rhetoric with contemporary communication theory, 
                creating a bridge between timeless principles and modern practice.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                I hold a Ph.D. in Applied Linguistics from Oxford University and have taught 
                at prestigious institutions across three continents. My research focuses on 
                cross-cultural communication, business English, and the intersection of 
                technology and language learning.
              </p>
              
              <div className="pt-6 border-t border-border">
                <h4 className="text-xl mb-3" style={{ fontFamily: 'var(--font-serif)' }}>
                  Teaching Philosophy
                </h4>
                <p className="text-foreground/80 leading-relaxed italic">
                  "I believe that communication is not just about conveying information—it's 
                  about building connections, fostering understanding, and empowering individuals 
                  to share their unique perspectives with confidence and clarity. Every student 
                  has a voice worth hearing; my role is to help them find it."
                </p>
              </div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="text-center p-6 bg-secondary/50 rounded-xl"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-4xl mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                  {stat.value}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
