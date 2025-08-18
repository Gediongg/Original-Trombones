import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center space-x-8 text-sm text-gray-600">
            <a 
              href="#privacy" 
              className="hover:text-gray-900 transition-colors duration-200"
            >
              Privacy
            </a>
            <a 
              href="#terms" 
              className="hover:text-gray-900 transition-colors duration-200"
            >
              Terms
            </a>
            <a 
              href="#contact" 
              className="hover:text-gray-900 transition-colors duration-200"
            >
              Contact
            </a>
          </div>
          <div className="text-sm text-gray-500">
            Copyright 2016, Original Trombones
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;