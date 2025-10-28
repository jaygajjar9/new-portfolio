import React, { useState } from 'react';
import { certifications } from '../data';
import { Certification } from '../types';
import AnimatedSection from './AnimatedSection';

const CertificationCard: React.FC<{ cert: Certification }> = ({ cert }) => (
  <div className="content-card rounded-lg p-6 flex flex-col h-full">
    <h3 className="text-lg font-bold text-[#38bdf8] flex-grow">{cert.name}</h3>
    <p className="text-md text-[#b0bac6] mt-1">{cert.issuer}</p>
    <p className="text-sm text-gray-400 mt-1 mb-3">{cert.date}</p>
    <div className="flex flex-wrap gap-2 mt-auto pt-2">
      {cert.skills.map((skill, index) => (
        <span key={index} className="bg-gray-700 text-[#38bdf8] text-xs font-semibold px-2.5 py-1 rounded-full">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const Certifications: React.FC<{ id: string; animationType?: 'fade-up' | 'zoom-in' }> = ({ id, animationType }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const initialCount = 8;
  const displayedCerts = isExpanded ? certifications : certifications.slice(0, initialCount);

  return (
    <AnimatedSection id={id} className="py-24" animationType={animationType}>
      <h2 className="text-4xl font-bold text-center mb-12 text-[#e6edf3]">Licenses & Certifications</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayedCerts.map((cert, index) => (
          <CertificationCard key={index} cert={cert} />
        ))}
      </div>
      {certifications.length > initialCount && (
        <div className="text-center mt-12">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-6 py-3 border-2 border-[#38bdf8] text-[#38bdf8] font-semibold rounded-lg hover:bg-[#38bdf8] hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </button>
        </div>
      )}
    </AnimatedSection>
  );
};

export default Certifications;