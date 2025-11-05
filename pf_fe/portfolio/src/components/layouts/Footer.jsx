import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-blue-900 border-t border-purple-700 py-8">
      <div className="max-w-7xl mx-auto px-4 pr-0 text-right text-gray-400">
        <p>&copy; 2025 Portfolio. Built with Spring Boot, MongoDB & React.</p>
        <p className="text-sm mt-2">
          Automated data sync • Real-time notifications 
        </p>
        
        {/* LinkedIn and Email Links */}
        <div className="mt-4 space-y-3 flex flex-col items-end">
          <div>

            <a 
              href="linkedin.com/in/varun-tripathi-bb338a295" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-cyan-400" />
              <span>Varun Tripathi</span>
            </a>
          </div>
          <div>
            
            <a 
              href="varun.tripathi2004@gmail.com"
              className="inline-flex items-center gap-2 hover:text-cyan-400 transition-colors"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};