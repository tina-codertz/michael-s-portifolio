import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, Trophy, Star, Medal } from 'lucide-react';

export function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      icon: Award,
      title: "Ph.D. in Applied Linguistics",
      institution: "University of Oxford",
      year: "2008",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Award,
      title: "M.A. in Communication Studies",
      institution: "University of Cambridge",
      year: "2004",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Star,
      title: "TESOL International Certification",
      institution: "TESOL International Association",
      year: "2010",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Star,
      title: "Advanced Business Communication Certificate",
      institution: "Harvard Business School",
      year: "2015",
      color: "from-red-500 to-red-600"
    }
  ];

  const awards = [
    {
      icon: Trophy,
      title: "Distinguished Teaching Award",
      organization: "Stanford University",
      year: "2023",
      description: "Recognizing excellence in undergraduate education"
    },
    {
      icon: Medal,
      title: "Best Research Paper Award",
      organization: "International Communication Association",
      year: "2022",
      description: "For outstanding contribution to communication research"
    },
    {
      icon: Trophy,
      title: "Faculty Excellence Award",
      organization: "University of Cambridge",
      year: "2017",
      description: "For exceptional teaching and mentorship"
    },
    {
      icon: Medal,
      title: "Excellence in Academic Publishing",
      organization: "Applied Linguistics Association",
      year: "2021",
      description: "For significant scholarly contributions to the field"
    },
    {
      icon: Star,
      title: "Innovation in Pedagogy Award",
      organization: "National Communication Association",
      year: "2020",
      description: "For pioneering digital communication teaching methods"
    },
    {
      icon: Trophy,
      title: "Outstanding Service Award",
      organization: "National University of Singapore",
      year: "2014",
      description: "For exceptional contribution to academic community"
    }
  ];

  return (
    <section id="certifications" ref={ref} className="py-20 md:py-32 bg-white">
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
              Credentials & Recognition
            </span>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Certifications & Awards
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Academic qualifications and professional recognition
            </p>
          </motion.div>

          {/* Certifications */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl mb-8 text-center" 
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Academic Degrees & Certifications
            </motion.h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  className="relative overflow-hidden bg-gradient-to-br from-white to-secondary/30 rounded-xl p-6 shadow-lg border border-border/50"
                >
                  {/* Decorative corner */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cert.color} opacity-10 rounded-bl-full`} />
                  
                  <div className="relative flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${cert.color} rounded-lg flex items-center justify-center shadow-lg`}
                    >
                      <cert.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <h4 className="text-lg mb-1" style={{ fontFamily: 'var(--font-serif)' }}>
                        {cert.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-1">{cert.institution}</p>
                      <p className="text-sm font-semibold text-accent">{cert.year}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-2xl mb-8 text-center" 
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Academic Awards & Honors
            </motion.h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {awards.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-border/50"
                >
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      transition={{ duration: 0.3 }}
                      className="w-16 h-16 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center mb-4 shadow-lg"
                    >
                      <award.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h4 className="text-lg mb-2 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-serif)' }}>
                      {award.title}
                    </h4>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {award.organization}
                    </p>
                    
                    <p className="text-sm font-semibold text-accent mb-3">
                      {award.year}
                    </p>
                    
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {award.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
