import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../mockData';
import { Card, CardContent } from './ui/card';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Patient Reviews</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">What Patients Say</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Real experiences from patients who trust Dr. Mitchell with their healthcare
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
              <CardContent className="p-8">
                <Quote className="h-12 w-12 text-blue-200 mb-4" />
                
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  {testimonial.text}
                </p>

                {/* Author */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.date}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;