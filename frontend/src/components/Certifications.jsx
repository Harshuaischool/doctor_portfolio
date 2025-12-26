import React from 'react';
import { Award } from 'lucide-react';
import { certifications } from '../mockData';
import { Card, CardContent } from './ui/card';

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Credentials</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Certifications & Licenses</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Recognized qualifications ensuring the highest standards of care
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => (
            <Card key={cert.id} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 space-y-4">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Award className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.title}</h3>
                  <p className="text-gray-600 text-sm mb-1">{cert.organization}</p>
                  <p className="text-blue-600 text-sm font-semibold">{cert.year}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;