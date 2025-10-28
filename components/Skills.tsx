import React from 'react';
import { skillCategories } from '../data';
import AnimatedSection from './AnimatedSection';

const Skills: React.FC<{ id: string; animationType?: 'fade-up' | 'zoom-in' }> = ({ id, animationType }) => {
  return (
    <AnimatedSection id={id} className="py-24" animationType={animationType}>
      <h2 className="text-4xl font-bold text-center mb-12 text-[#e6edf3]">Skills</h2>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(skillCategories).map(([category, skills]) => (
          <div key={category} className="content-card rounded-lg p-6">
            <h3 className="text-2xl font-bold text-[#38bdf8] mb-4">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-gray-700 text-[#b0bac6] text-sm font-medium px-3 py-1.5 rounded-md">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Skills;