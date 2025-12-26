import React from 'react';
import { Shield, Heart, User, Users } from 'lucide-react';
import { specialties } from '../mockData';
import { Card, CardContent } from './ui/card';

const iconMap = {
  Shield: Shield,
  Heart: Heart,
  User: User,
  Users: Users
};

const Specialties = () => {
  return (
    <section id="specialties" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Medical Specialties</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">Areas of Expertise</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Comprehensive care across multiple medical disciplines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((specialty) => {
            const IconComponent = iconMap[specialty.icon];
            return (
              <Card key={specialty.id} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <IconComponent className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{specialty.title}</h3>
                  <p className="text-gray-600">{specialty.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Specialties;