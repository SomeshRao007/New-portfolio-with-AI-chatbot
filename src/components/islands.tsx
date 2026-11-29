import React from 'react';
import { AnimatedSection } from './AnimatedSection';
import Hero from './Hero';
import Stats from './Stats';
import Skills from './Skills';
import Timeline from './Timeline';
import Projects from './Projects';
import Certifications from './Certifications';
import Testimonials from './Testimonials';
import LearningList from './LearningList';
import Contact from './Contact';

type Props<T extends React.ComponentType<any>> = React.ComponentProps<T>;

export const HeroSection = (props: Props<typeof Hero>) => (
  <AnimatedSection id="home" className="pt-20 -mt-20"><Hero {...props} /></AnimatedSection>
);
export const StatsSection = (props: Props<typeof Stats>) => (
  <AnimatedSection delay={0.2}><Stats {...props} /></AnimatedSection>
);
export const SkillsSection = (props: Props<typeof Skills>) => (
  <AnimatedSection id="skills" className="pt-20 -mt-20"><Skills {...props} /></AnimatedSection>
);
export const TimelineSection = (props: Props<typeof Timeline>) => (
  <AnimatedSection id="timeline" className="pt-20 -mt-20"><Timeline {...props} /></AnimatedSection>
);
export const ProjectsSection = (props: Props<typeof Projects>) => (
  <AnimatedSection id="projects" className="pt-20 -mt-20"><Projects {...props} /></AnimatedSection>
);
export const CertificationsSection = (props: Props<typeof Certifications>) => (
  <AnimatedSection id="certifications" className="pt-20 -mt-20"><Certifications {...props} /></AnimatedSection>
);
export const TestimonialsSection = (props: Props<typeof Testimonials>) => (
  <AnimatedSection id="testimonials" className="pt-20 -mt-20"><Testimonials {...props} /></AnimatedSection>
);
export const LearningSection = (props: Props<typeof LearningList>) => (
  <AnimatedSection id="learning" className="pt-20 -mt-20"><LearningList {...props} /></AnimatedSection>
);
export const ContactSection = (props: Props<typeof Contact>) => (
  <AnimatedSection id="contact" className="pt-20 -mt-20"><Contact {...props} /></AnimatedSection>
);
