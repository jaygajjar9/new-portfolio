import React from 'react';
import { experiences } from '../data';
import { ExperienceItem } from '../types';
import AnimatedSection from './AnimatedSection';

const ExperienceCard: React.FC<{ item: ExperienceItem }> = ({ item }) => (
  <div className="mb-8 flex">
    <div className="flex flex-col items-center mr-4">
      <div>
        <div className="flex items-center justify-center w-10 h-10 border-2 border-[#38bdf8] rounded-full">
          <div className="w-5 h-5 bg-[#38bdf8] rounded-full"></div>
        </div>
      </div>
      <div className="w-px h-full bg-gray-600"></div>
    </div>
    <div className="content-card rounded-lg p-6 pb-8 flex-1">
      <h3 className="text-xl font-bold text-[#38bdf8] mb-1">{item.role}</h3>
      <p className="text-lg font-semibold text-[#e6edf3]">{item.company}</p>
      <p className="text-sm text-gray-400 mb-3">
        {item.duration} &middot; {item.location} {item.hybrid && '(Hybrid)'}
      </p>
      <ul className="list-disc list-inside space-y-2 text-[#b0bac6] mb-4">
        {item.description.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {item.skills.map((skill, index) => (
          <span key={index} className="bg-gray-700 text-[#38bdf8] text-xs font-semibold px-2.5 py-1 rounded-full">
            {skill}
          </span>
        ))}
      </div>
    </div>
  </div>
);


const Experience: React.FC<{ id: string; animationType?: 'fade-up' | 'zoom-in' }> = ({ id, animationType }) => {
  return (
    <AnimatedSection id={id} className="py-24" animationType={animationType}>
      <h2 className="text-4xl font-bold text-center mb-12 text-[#e6edf3]">Work Experience</h2>
      <div className="max-w-4xl mx-auto">
        {experiences.map((item, index) => (
          <ExperienceCard key={index} item={item} />
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Experience;