import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    year: '2023',
    client: 'Fury Henrie',
    title: 'How we help Muxa Scale up',
    image: '/project1.png', // Replace with your image path
  },
  {
    id: 2,
    year: '2022',
    client: 'Cary Neville',
    title: 'Scaling up Bags Chop',
    image: '/project2.png', // Replace with your image path
  },
  {
    id: 3,
    year: '2021',
    client: 'Hang Fern',
    title: 'Empowering Fitness Enthusiasts With HighTech',
    image: '/project3.png', // Replace with your image path
  },
];

export default function PastProjects() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-cyan-50 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-3">
              Case Studies
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
              Our Past Projects
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              View our past projects, and see how it help brands scale up
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="hidden md:flex gap-3">
            <button className="w-12 h-12 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Project Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10"></div>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    {project.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                    {project.client}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                    {project.title}
                  </h3>
                  <button className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <button className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
            View More
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}