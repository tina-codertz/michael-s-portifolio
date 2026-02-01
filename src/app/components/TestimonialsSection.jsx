import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Emily Thompson",
      role: "MBA Graduate",
      institution: "Stanford University",
      text: "Dr. Anderson transformed my approach to business communication. Her insights on cross-cultural communication have been invaluable in my international consulting career. She doesn't just teach theory—she equips you with practical skills that make a real difference.",
      rating: 5
    },
    {
      name: "Dr. Michael Chen",
      role: "Assistant Professor",
      institution: "University of Cambridge",
      text: "Working with Dr. Anderson as a postdoctoral researcher was transformative. Her mentorship in academic writing and publishing helped me secure my current position. She has an exceptional ability to provide constructive feedback that elevates your work.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "PhD Candidate",
      institution: "Stanford University",
      text: "Dr. Anderson's course on academic discourse completely changed how I approach my research writing. Her teaching style is engaging, supportive, and incredibly effective. I can confidently say she's the best professor I've had in my academic journey.",
      rating: 5
    },
    {
      name: "James Rodriguez",
      role: "Corporate Executive",
      institution: "Workshop Participant",
      text: "The Executive Communication Workshop led by Dr. Anderson was a game-changer for my leadership communication. She has a unique talent for making complex communication concepts accessible and immediately applicable in professional settings.",
      rating: 5
    },
    {
      name: "Dr. Priya Sharma",
      role: "Colleague & Researcher",
      institution: "National University of Singapore",
      text: "Dr. Anderson is not only an outstanding educator but also a brilliant researcher. Her work on cross-cultural communication has significantly influenced our field. It's been an honor to collaborate with her on multiple research projects.",
      rating: 5
    },
    {
      name: "Alex Kim",
      role: "International Student",
      institution: "Stanford University",
      text: "As an ESL student, I was anxious about public speaking. Dr. Anderson's patient guidance and innovative teaching methods helped me overcome my fears. Now I confidently present at conferences. She truly cares about each student's success.",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-white to-primary/5">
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
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              What People Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Feedback from students, colleagues, and workshop participants
            </p>
          </motion.div>

          {/* Carousel */}
          <div className="relative max-w-4xl mx-auto">
            {/* Main testimonial card */}
            <div className="relative min-h-[400px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="w-full"
                >
                  <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl border border-border/50 relative">
                    {/* Quote icon */}
                    <div className="absolute -top-6 left-8 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg">
                      <Quote className="w-6 h-6 text-white" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-6 mt-4">
                      {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                      ))}
                    </div>

                    {/* Testimonial text */}
                    <p className="text-lg md:text-xl leading-relaxed text-foreground/90 mb-8 italic">
                      "{testimonials[currentIndex].text}"
                    </p>

                    {/* Author info */}
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-xl font-bold">
                        {testimonials[currentIndex].name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonials[currentIndex].role}
                        </p>
                        <p className="text-sm text-accent">
                          {testimonials[currentIndex].institution}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-border"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </motion.button>

              {/* Dots indicator */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`transition-all ${
                      index === currentIndex
                        ? 'w-8 h-3 bg-primary'
                        : 'w-3 h-3 bg-muted hover:bg-primary/50'
                    } rounded-full`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors border border-border"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
