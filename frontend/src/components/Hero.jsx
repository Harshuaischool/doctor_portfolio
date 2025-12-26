import React from 'react';
import { Calendar, Award, Users } from 'lucide-react';
import { Button } from './ui/button';
import { doctorInfo } from '../mockData';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                Board Certified Physician
              </span>
            </div>
            
            <h1 className="text-5xl font-bold text-gray-900 leading-tight">
              {doctorInfo.name}
            </h1>
            
            <p className="text-xl text-blue-600 font-medium">
              {doctorInfo.designation} • {doctorInfo.specialty}
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {doctorInfo.tagline}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={() => scrollToSection('appointment')}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Appointment
              </Button>
              <Button
                onClick={() => scrollToSection('about')}
                size="lg"
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <div className="text-3xl font-bold text-blue-600">{doctorInfo.yearsOfExperience}+</div>
                <div className="text-sm text-gray-600 mt-1">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">{doctorInfo.patientsServed}</div>
                <div className="text-sm text-gray-600 mt-1">Patients Served</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600">{doctorInfo.successRate}</div>
                <div className="text-sm text-gray-600 mt-1">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Doctor Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={doctorInfo.heroImage}
                alt={doctorInfo.name}
                className="w-full h-[600px] object-cover"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Award className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Recognition</div>
                      <div className="font-semibold text-gray-900">Top Rated Physician</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;