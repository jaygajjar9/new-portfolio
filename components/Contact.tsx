import React from 'react';
import AnimatedSection from './AnimatedSection';

const Contact: React.FC<{ id: string; animationType?: 'fade-up' | 'zoom-in' }> = ({ id, animationType }) => {
  return (
    <AnimatedSection id={id} className="py-24" animationType={animationType}>
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-[#e6edf3]">Get In Touch</h2>
        <form className="content-card rounded-xl p-8 shadow-2xl">
          <p className="text-center text-[#b0bac6] mb-8">
            Have a question or want to work together? Leave your details and I'll get back to you.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="first-name" className="block text-gray-400 text-sm font-medium mb-2">First Name</label>
              <input type="text" id="first-name" name="first-name" className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-3 px-4 text-[#e6edf3] focus:outline-none focus:ring-2 focus:ring-[#38bdf8] transition-all" />
            </div>
            <div>
              <label htmlFor="last-name" className="block text-gray-400 text-sm font-medium mb-2">Last Name</label>
              <input type="text" id="last-name" name="last-name" className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-3 px-4 text-[#e6edf3] focus:outline-none focus:ring-2 focus:ring-[#38bdf8] transition-all" />
            </div>
          </div>
          <div className="mb-6">
            <label htmlFor="notes" className="block text-gray-400 text-sm font-medium mb-2">Notes</label>
            <textarea id="notes" name="notes" rows={4} className="w-full bg-[#0d1117] border border-gray-700 rounded-lg py-3 px-4 text-[#e6edf3] focus:outline-none focus:ring-2 focus:ring-[#38bdf8] transition-all"></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="w-full md:w-auto px-8 py-3 bg-[#38bdf8] hover:bg-blue-500 text-black font-bold rounded-lg transition-colors shadow-lg">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </AnimatedSection>
  );
};

export default Contact;