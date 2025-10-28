import React from 'react';
import AnimatedSection from './AnimatedSection';

const About: React.FC<{ id: string; animationType?: 'fade-up' | 'zoom-in' }> = ({ id, animationType }) => {
  return (
    <AnimatedSection id={id} className="py-24" animationType={animationType}>
      <h2 className="text-4xl font-bold text-center mb-12 text-[#e6edf3]">About Me</h2>
      <div className="max-w-4xl mx-auto text-lg text-[#b0bac6] leading-relaxed content-card rounded-lg p-8">
        <p className="mb-6">
          I am a passionate and dedicated Computer Science student at Elmhurst University with a strong focus on Artificial Intelligence and Machine Learning. My research and projects are centered around Large Language Models (LLMs) and Generative AI, where I explore everything from ecosystem scalability to real-world applications.
        </p>
        <p className="mb-6">
          With hands-on experience in building AI agent builders, prototyping connector-based workflows, and deploying cloud-native pipelines, I am adept at bridging the gap between innovative research and practical implementation. My skills span across Python, TensorFlow, PyTorch, and various cloud technologies like AWS and Google Cloud.
        </p>
        <p>
          I founded IntelligentLLM to create a scalable web application for AI workloads with a no-code/low-code interface, and have a background in software engineering where I've developed systems that significantly improved operational efficiencies. I'm always eager to take on new challenges and contribute to cutting-edge technology.
        </p>
      </div>
    </AnimatedSection>
  );
};

export default About;