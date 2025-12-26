import React from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';
import { experience } from '../mockData';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Professional Journey</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Experience & Education</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            A proven track record of excellence in medical practice and education
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200"></div>

            {/* Timeline items */}
            <div className="space-y-8">
              {experience.map((item, index) => (
                <div key={item.id} className="relative flex items-start space-x-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg z-10">
                    {index < 2 ? (
                      <Briefcase className="h-8 w-8 text-white" />
                    ) : (
                      <GraduationCap className="h-8 w-8 text-white" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                    <div className="text-blue-600 font-semibold text-sm mb-2">{item.year}</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <div className="text-gray-700 font-medium mb-2">{item.organization}</div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;