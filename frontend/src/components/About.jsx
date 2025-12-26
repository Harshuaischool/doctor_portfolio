import React from 'react';
import { CheckCircle } from 'lucide-react';
import { doctorInfo, aboutDoctor } from '../mockData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img
                src={doctorInfo.aboutImage}
                alt="Dr. Mitchell"
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-xl shadow-xl">
                <div className="text-4xl font-bold">{doctorInfo.yearsOfExperience}+</div>
                <div className="text-sm mt-1">Years of Excellence</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">About the Doctor</span>
              <h2 className="text-4xl font-bold text-gray-900 mt-2">Dedicated to Your Health & Wellness</h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              {aboutDoctor.bio}
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
              <p className="text-gray-700 italic">
                "{aboutDoctor.philosophy}"
              </p>
            </div>

            <div className="space-y-3">
              {aboutDoctor.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;