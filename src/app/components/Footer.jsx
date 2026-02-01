import { motion } from 'motion/react';
import { GraduationCap, Linkedin, Mail, FileText } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: GraduationCap,
      label: "Google Scholar",
      url: "https://scholar.google.com"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://linkedin.com"
    },
    {
      icon: FileText,
      label: "ResearchGate",
      url: "https://researchgate.net"
    },
    {
      icon: Mail,
      label: "Email",
      url: "mailto:s.anderson@stanford.edu"
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-primary to-primary/90 text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <blockquote className="text-xl md:text-2xl italic mb-4 max-w-3xl mx-auto leading-relaxed" style={{ fontFamily: 'var(--font-serif)' }}>
              "The limits of my language mean the limits of my world."
            </blockquote>
            <cite className="text-white/80 not-italic">— Ludwig Wittgenstein</cite>
          </motion.div>

          <div className="border-t border-white/20 pt-12">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* About */}
              <div>
                <h3 className="text-xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                  Dr. Sarah Anderson
                </h3>
                <p className="text-white/80 leading-relaxed text-sm">
                  Professor of Communication Skills & English Language at Stanford University. 
                  Dedicated to empowering students through effective communication and language mastery.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="text-xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm">
                  {['About', 'Expertise', 'Publications', 'Testimonials', 'Contact'].map((link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase()}`}
                        className="text-white/80 hover:text-white transition-colors inline-block hover:translate-x-1 transform transition-transform"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connect */}
              <div>
                <h3 className="text-xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                  Connect
                </h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
                <p className="text-white/60 text-xs mt-4">
                  s.anderson@stanford.edu
                </p>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
              <p>© {currentYear} Dr. Sarah Anderson. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
