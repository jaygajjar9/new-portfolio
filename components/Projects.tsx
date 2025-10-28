import React from 'react';
import { projects } from '../data';
import { Project } from '../types';
import AnimatedSection from './AnimatedSection';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="content-card rounded-lg p-6 flex flex-col h-full">
    <h3 className="text-xl font-bold text-[#38bdf8] mb-2">{project.name}</h3>
    <p className="text-[#b0bac6] flex-grow mb-4">{project.description}</p>
    <a
      href={`https://${project.url}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#38bdf8] hover:text-blue-400 transition-colors self-start"
    >
      Visit Website &rarr;
    </a>
  </div>
);

const Projects: React.FC<{ id: string; animationType?: 'fade-up' | 'zoom-in' }> = ({ id, animationType }) => {
  return (
    <AnimatedSection id={id} className="py-24" animationType={animationType}>
      <h2 className="text-4xl font-bold text-center mb-12 text-[#e6edf3]">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Projects;