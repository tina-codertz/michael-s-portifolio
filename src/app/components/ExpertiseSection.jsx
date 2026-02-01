import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { MessageSquare, PenTool, Briefcase, BookOpen, Users2 } from 'lucide-react';

export function ExpertiseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const expertiseAreas = [
    {
      icon: MessageSquare,
      title: "Public Speaking",
      description: "Training students in rhetoric, persuasion, and confident presentation delivery for academic and professional contexts."
    },
    {
      icon: PenTool,
      title: "Academic Writing",
      description: "Developing critical writing skills for research papers, dissertations, and scholarly publications across disciplines."
    },
    {
      icon: Briefcase,
      title: "Business Communication",
      description: "Equipping professionals with effective communication strategies for corporate environments and leadership roles."
    },
    {
      icon: BookOpen,
      title: "English Language Instruction",
      description: "Teaching English as a Second Language with focus on fluency, accuracy, and cultural competency."
    },
    {
      icon: Users2,
      title: "Interpersonal Communication",
      description: "Fostering emotional intelligence and relationship-building skills through effective dialogue and active listening."
    }
  ];

  return (
    <section id="expertise" ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-white to-secondary/30">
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
              Areas of Expertise
            </span>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              What I Teach
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Specialized instruction across multiple domains of communication and language development
            </p>
          </motion.div>

          {/* Expertise Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group"
              >
                <div className="h-full bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all border border-border/50">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-lg mb-6 shadow-lg"
                  >
                    <area.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl mb-3 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-serif)' }}>
                    {area.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>

                  {/* Decorative accent line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-6"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
