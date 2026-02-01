import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { BookOpen, FileText, Users, ExternalLink } from 'lucide-react';

export function PublicationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState('all');

  const publications = [
    {
      type: 'book',
      title: "The Art of Academic Discourse: A Comprehensive Guide to Scholarly Communication",
      authors: "Michael, Mdoe.",
      year: "2023",
      publisher: "Oxford University Press",
      description: "A complete guide for graduate students and early-career researchers on effective academic communication."
    },
    {
      type: 'book',
      title: "Cross-Cultural Communication in Global Business",
      authors: "Michael, Mdoe, & Chen, L.",
      year: "2021",
      publisher: "Cambridge University Press",
      description: "Exploring communication strategies for multinational corporations and international teams."
    },
    {
      type: 'journal',
      title: "Digital Communication Pedagogy: Adapting Traditional Rhetoric for the Modern Classroom",
      authors: "Michael, Mdoe.",
      journal: "Journal of Communication Education",
      year: "2024",
      volume: "Vol. 48, No. 2",
      pages: "pp. 145-168"
    },
    {
      type: 'journal',
      title: "The Impact of Cultural Intelligence on Business Communication Effectiveness",
      authors: "Michael, M., Martinez, R., & Kim, J.",
      journal: "International Journal of Business Communication",
      year: "2023",
      volume: "Vol. 60, No. 4",
      pages: "pp. 512-538"
    },
    {
      type: 'journal',
      title: "Public Speaking Anxiety in Second Language Learners: Strategies for Success",
      authors: "Michael, S.",
      journal: "Applied Linguistics Review",
      year: "2022",
      volume: "Vol. 13, No. 3",
      pages: "pp. 298-324"
    },
    {
      type: 'conference',
      title: "AI-Assisted Language Learning: Opportunities and Challenges",
      authors: "Michael, S., & Thompson, P.",
      conference: "International Conference on Language Teaching and Technology",
      year: "2024",
      location: "Singapore"
    },
    {
      type: 'conference',
      title: "Emotional Intelligence and Effective Communication in Leadership",
      authors: "Michael, S.",
      conference: "Global Leadership Communication Summit",
      year: "2023",
      location: "London, UK"
    },
    {
      type: 'conference',
      title: "Reimagining Writing Pedagogy for the Digital Age",
      authors: "Michael, S., & Wilson, A.",
      conference: "Conference on College Composition and Communication",
      year: "2022",
      location: "Chicago, USA"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Publications', icon: FileText },
    { id: 'book', label: 'Books', icon: BookOpen },
    { id: 'journal', label: 'Journal Articles', icon: FileText },
    { id: 'conference', label: 'Conference Papers', icon: Users }
  ];

  const filteredPublications = activeFilter === 'all' 
    ? publications 
    : publications.filter(pub => pub.type === activeFilter);

  return (
    <section id="publications" ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-secondary/30 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-accent text-sm font-semibold tracking-wide uppercase mb-2 block">
              Publications & Research
            </span>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Academic Contributions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Research and publications advancing the field of communication studies
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {filters.map((filter) => (
              <motion.button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'bg-white text-foreground border border-border hover:border-primary'
                }`}
              >
                <filter.icon className="w-4 h-4" />
                {filter.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Publications List */}
          <motion.div layout className="space-y-6">
            {filteredPublications.map((pub, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ x: 8 }}
                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-border/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    {/* Type badge */}
                    <div className="flex items-center gap-2 mb-3">
                      {pub.type === 'book' && <BookOpen className="w-4 h-4 text-primary" />}
                      {pub.type === 'journal' && <FileText className="w-4 h-4 text-primary" />}
                      {pub.type === 'conference' && <Users className="w-4 h-4 text-primary" />}
                      <span className="text-sm font-semibold text-primary uppercase">
                        {pub.type}
                      </span>
                      <span className="text-sm text-muted-foreground">• {pub.year}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl mb-2 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-serif)' }}>
                      {pub.title}
                    </h3>

                    {/* Authors */}
                    <p className="text-sm text-muted-foreground mb-2">
                      {pub.authors}
                    </p>

                    {/* Publication details */}
                    <div className="text-sm text-muted-foreground">
                      {pub.type === 'book' && (
                        <p>{pub.publisher}</p>
                      )}
                      {pub.type === 'journal' && (
                        <p>
                          <span className="italic">{pub.journal}</span>, {pub.volume}, {pub.pages}
                        </p>
                      )}
                      {pub.type === 'conference' && (
                        <p>
                          {pub.conference}, {pub.location}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    {pub.description && (
                      <p className="text-muted-foreground mt-3 leading-relaxed">
                        {pub.description}
                      </p>
                    )}
                  </div>

                  {/* Link icon */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
