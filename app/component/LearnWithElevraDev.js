"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { User, Clock, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'UI/UX Design',
    description: 'Learn design fundamentals, modern frameworks',
    image: '/course1.jpg', // Replace with your image path
    expert: 'Expert',
    duration: '10hrs',
    originalPrice: 64,
    price: 40,
  },
  {
    id: 2,
    title: 'Data Analsis',
    description: 'Master data analysis, and machine learning',
    image: '/course2.jpg',
    expert: 'Expert',
    duration: '10hrs',
    originalPrice: 64,
    price: 40,
  },
  {
    id: 3,
    title: 'Front end Design',
    description: 'Master design basics, and react stunning visuals',
    image: '/course3.jpg',
    expert: 'Expert',
    duration: '10hrs',
    originalPrice: 64,
    price: 40,
  },
  {
    id: 4,
    title: 'Back end design',
    description: 'Master design basics, and react stunning visuals',
    image: '/course4.jpg',
    expert: 'Expert',
    duration: '10hrs',
    originalPrice: 64,
    price: 40,
  },
];

const categories = ['All courses', 'Designing', 'Development', 'Marketing', 'Data Science'];

export default function LearnWithElevraDev() {
  const [activeCategory, setActiveCategory] = useState('All courses');

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block text-blue-600 text-sm font-semibold mb-3">
            Highlight
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Learn with Elevra Devs
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Gain industry-relevant skills through expert-led lessons, practical projects, and real-world applications
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Course Image */}
                <div className="relative h-48 w-full">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Course Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 min-h-[40px]">
                    {course.description}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pb-4 border-b">
                    <span className="flex items-center gap-1">
                      <User size={14} />
                      {course.expert}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {course.duration}
                    </span>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400 line-through">
                        ${course.originalPrice}
                      </span>
                      <span className="text-2xl font-bold text-blue-600">
                        ${course.price}
                      </span>
                    </div>
                    <button className="px-4 py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold text-sm hover:bg-blue-600 hover:text-white transition-colors">
                      Enroll now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Explore All Button */}
          <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
            Explore all
          </button>
        </div>
      </section>

      {/* Footer */}
    
    </div>
  );
}