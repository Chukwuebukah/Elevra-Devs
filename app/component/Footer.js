import React from 'react'
import { Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';

const footer = () => {
  return (
    <div>
        <footer className="bg-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">E</span>
                </div>
                <span className="font-bold text-gray-900">Elevra Devs</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                We design and build websites that look amazing, load fast, and sell more. Every project is crafted to grow your business and create seamless journeys.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <Linkedin size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <Youtube size={16} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Data Studio</a></li>
                <li><a href="#" className="hover:text-blue-600">Data Analysis</a></li>
                <li><a href="#" className="hover:text-blue-600">Resources</a></li>
                <li><a href="#" className="hover:text-blue-600">FAQs</a></li>
                <li><a href="#" className="hover:text-blue-600">Career</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Home</a></li>
                <li><a href="#" className="hover:text-blue-600">About</a></li>
                <li><a href="#" className="hover:text-blue-600">Services</a></li>
                <li><a href="#" className="hover:text-blue-600">Testimonials</a></li>
                <li><a href="#" className="hover:text-blue-600">Pricing</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms</a></li>
                <li><a href="#" className="hover:text-blue-600">Copyright</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex justify-between items-center pt-8 text-sm text-gray-600">
            <p>© Elevra Devs. All Rights Reserved.</p>
            <a href="#" className="hover:text-blue-600">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default footer
