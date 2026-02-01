import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Building2, Calendar } from 'lucide-react';

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      period: "2018 - Present",
      institution: "Stanford University",
      location: "California, USA",
      role: "Professor of Communication Studies",
      courses: [
        "Advanced Rhetoric and Composition",
        "Business Communication Strategies",
        "Cross-Cultural Communication",
        "Digital Communication in the Modern Age"
      ],
      workshops: [
        "Executive Communication Workshop Series",
        "Academic Writing Intensive",
        "Public Speaking Masterclass"
      ]
    },
    {
      period: "2014 - 2018",
      institution: "University of Cambridge",
      location: "Cambridge, UK",
      role: "Associate Professor of Applied Linguistics",
      courses: [
        "English Language Pedagogy",
        "Sociolinguistics and Society",
        "Second Language Acquisition",
        "Research Methods in Linguistics"
      ],
      workshops: [
        "ESL Teacher Training Program",
        "Language Assessment Workshop",
        "Academic Presentation Skills"
      ]
    },
    {
      period: "2010 - 2014",
      institution: "National University of Singapore",
      location: "Singapore",
      role: "Assistant Professor of English Language",
      courses: [
        "Professional Communication",
        "English for Specific Purposes",
        "Discourse Analysis",
        "Writing for Publication"
      ],
      workshops: [
        "Business English Bootcamp",
        "Grant Writing Workshop",
        "Conference Presentation Skills"
      ]
    },
    {
      period: "2008 - 2010",
      institution: "University of Toronto",
      location: "Toronto, Canada",
      role: "Postdoctoral Research Fellow",
      courses: [
        "Introduction to Linguistics",
        "Communication Theory",
        "English Composition"
      ],
      workshops: [
        "Academic Writing Support",
        "Peer Mentoring Program"
      ]
    }
  ];

  return (
    <section id="experience" ref={ref} className="py-20 md:py-32 bg-white">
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
              Teaching & Experience
            </span>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Academic Career
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              A journey across leading institutions, shaping the next generation of communicators
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary transform md:-translate-x-1/2" />

            {/* Timeline items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative grid md:grid-cols-2 gap-8 items-center ${
                    index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 0 ? 'md:pr-12' : 'md:pl-12 md:col-start-2'}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white border border-border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                    >
                      {/* Period badge */}
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span className="text-accent font-semibold">{exp.period}</span>
                      </div>

                      {/* Institution */}
                      <h3 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-serif)' }}>
                        {exp.institution}
                      </h3>
                      
                      {/* Location */}
                      <div className="flex items-center gap-2 mb-3 text-muted-foreground">
                        <Building2 className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>

                      {/* Role */}
                      <p className="font-semibold text-primary mb-4">{exp.role}</p>

                      {/* Courses */}
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-foreground/70">
                          Courses Taught
                        </h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {exp.courses.map((course, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-accent mt-1">•</span>
                              <span>{course}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Workshops */}
                      <div>
                        <h4 className="font-semibold mb-2 text-sm uppercase tracking-wide text-foreground/70">
                          Workshops & Seminars
                        </h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {exp.workshops.map((workshop, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-accent mt-1">•</span>
                              <span>{workshop}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>

                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 top-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.2 }}
                      className="w-6 h-6 bg-accent rounded-full border-4 border-white shadow-lg"
                    />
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
