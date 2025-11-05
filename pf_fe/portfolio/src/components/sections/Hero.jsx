import React, { useState, useEffect } from 'react';
import { Code, X, Minus, Maximize2 } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = ({ onNavigate }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [windowState, setWindowState] = useState('normal'); // 'normal', 'minimized', 'maximized'
  const [hoveredButton, setHoveredButton] = useState(null); // 'close', 'minimize', 'maximize'
  
  const fullText = `Trynna be dev Varun Tripathi

doing Btech from IIIT Nagpur, ECE Iot.

currently my tech stack is Spring, React and Tailwind, Mongo Db and MySQL.

Gonna keep this website up to date the progress of  my life

THANK YOU FOR VISITING`;
  
  const typingSpeed = 50;
  const deletingSpeed = 30;
  const pauseTime = 3000;
  const lineBreakDelay = 100;

  useEffect(() => {
    let timeout;

    if (!isDeleting && displayedText === fullText) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      const nextChar = fullText[displayedText.length];
      const delay = nextChar === '\n' ? lineBreakDelay : typingSpeed;
      
      timeout = setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      }, delay);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, fullText]);

  const handleClose = () => {
    setHoveredButton(null);
    setWindowState('minimized');
  };

  const handleMinimize = () => {
    setHoveredButton(null);
    setWindowState('minimized');
  };

  const handleMaximize = () => {
    setHoveredButton(null);
    setWindowState(windowState === 'maximized' ? 'normal' : 'maximized');
  };

  const handleRestore = () => {
    setWindowState('normal');
  };

  const textLines = displayedText.split('\n');

  // Minimized state
  if (windowState === 'minimized') {
    return (
      <>
        <section id="home" className="relative min-h-screen flex items-center px-4 pt-20">
          {/* Minimized Terminal Bar */}
          <button
            onClick={handleRestore}
            className="fixed top-16 left-4 z-50 bg-gray-800 rounded-t-lg px-4 py-2 shadow-lg border border-gray-700 border-b-0 hover:bg-gray-700 transition-all duration-500 ease-in-out flex items-center gap-2 group"
          >
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>
            <span className="text-xs text-gray-400 font-mono group-hover:text-gray-300 transition-colors duration-300">terminal</span>
          </button>

          <div className="max-w-4xl mx-auto text-center w-full transition-all duration-700 ease-in-out" style={{ transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)' }}>
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                  <Code className="w-16 h-16 text-cyan-400" />
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Full Stack Developer
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 mb-8">
                Crafting elegant solutions with modern technologies
              </p>
              
              <div className="flex justify-center space-x-4">
                <Button onClick={() => onNavigate('projects')} variant="primary">
                  View Projects
                </Button>
                <Button onClick={() => onNavigate('contact')} variant="outline">
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center px-4 pt-20">
      {/* Fixed Terminal Monitor - with Bounce Animation */}
      <div
        className={`fixed left-4 top-20 z-30 transition-all duration-900 transform ${
          windowState === 'maximized'
            ? 'w-96 h-[70vh] animate-bounceWindow'
            : windowState === 'minimized'
            ? 'opacity-0 scale-90'
            : 'w-64 h-[50vh] animate-bounceWindow'
        }`}
        style={{
          transitionProperty: 'width, height, opacity, transform',
          transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
          transitionDuration: '900ms',
        }}
      >
        <div
          className="h-full bg-gray-800 rounded-lg shadow-2xl border border-gray-700 transition-all duration-900"
          style={{
            transitionProperty: 'padding, height',
            transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            transitionDuration: '900ms',
            padding: windowState === 'maximized' ? '0.75rem' : '0.5rem',
          }}
        >
          <div
            className="h-full bg-black rounded border-2 border-gray-600 overflow-hidden transition-all duration-900"
            style={{
              transitionProperty: 'padding, height, border-width',
              transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
              transitionDuration: '900ms',
              padding: windowState === 'maximized' ? '1rem' : '0.75rem',
            }}
          >
            {/* Terminal Header */}
            <div className="flex items-center gap-2 mb-2 pb-1 border-b border-gray-700">
              {/* Close */}
              <button
                onClick={handleClose}
                onMouseEnter={() => setHoveredButton('close')}
                onMouseLeave={() => setHoveredButton(null)}
                className="relative w-3 h-3 rounded-full transition-all duration-300 ease-in-out flex items-center justify-center group"
              >
                {hoveredButton === 'close' ? (
                  <X className="w-2.5 h-2.5 text-red-600 opacity-100 transition-all duration-300 ease-in-out" />
                ) : (
                  <div className="w-full h-full rounded-full bg-red-500 group-hover:bg-red-600 transition-all duration-300 ease-in-out"></div>
                )}
              </button>

              {/* Minimize */}
              <button
                onClick={handleMinimize}
                onMouseEnter={() => setHoveredButton('minimize')}
                onMouseLeave={() => setHoveredButton(null)}
                className="relative w-3 h-3 rounded-full transition-all duration-300 ease-in-out flex items-center justify-center group"
              >
                {hoveredButton === 'minimize' ? (
                  <Minus className="w-2.5 h-2.5 text-yellow-600 opacity-100 transition-all duration-300 ease-in-out" />
                ) : (
                  <div className="w-full h-full rounded-full bg-yellow-500 group-hover:bg-yellow-600 transition-all duration-300 ease-in-out"></div>
                )}
              </button>

              {/* Maximize */}
              <button
                onClick={handleMaximize}
                onMouseEnter={() => setHoveredButton('maximize')}
                onMouseLeave={() => setHoveredButton(null)}
                className="relative w-3 h-3 rounded-full transition-all duration-300 ease-in-out flex items-center justify-center group"
              >
                {hoveredButton === 'maximize' ? (
                  <Maximize2 className="w-2.5 h-2.5 text-green-600 opacity-100 transition-all duration-300 ease-in-out" />
                ) : (
                  <div className="w-full h-full rounded-full bg-green-500 group-hover:bg-green-600 transition-all duration-300 ease-in-out"></div>
                )}
              </button>

              <span className="ml-2 text-xs text-gray-500 font-mono">terminal</span>
            </div>
            
            {/* Terminal Content */}
            <div
              className="overflow-y-auto transition-all duration-900"
              style={{
                height: windowState === 'maximized' ? 'calc(100% - 2.5rem)' : 'calc(100% - 2rem)',
                transitionProperty: 'height',
                transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                transitionDuration: '900ms',
              }}
            >
              <pre className="text-xs font-mono leading-relaxed whitespace-pre-wrap transition-all duration-700 ease-in-out" style={{ color: '#008000' }}>
                {textLines.map((line, index) => (
                  <React.Fragment key={index}>
                    {line || '\u00A0'}
                    {index < textLines.length - 1 && '\n'}
                  </React.Fragment>
                ))}
                {!isDeleting && displayedText !== fullText && (
                  <span className="animate-pulse" style={{ color: '#ffffff' }}>|</span>
                )}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Hero content */}
      <div
        className={`max-w-4xl mx-auto text-center flex-1 transition-all duration-900 ${
          windowState === 'maximized' ? 'ml-[408px]' : 'ml-[280px]'
        }`}
        style={{
          transitionProperty: 'margin-left',
          transitionTimingFunction: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
          transitionDuration: '900ms',
        }}
      >
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-1">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
              <Code className="w-16 h-16 text-cyan-400" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Full Stack Developer
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-8">
            Crafting elegant solutions with modern technologies
          </p>

          <div className="flex justify-center space-x-4">
            <Button onClick={() => onNavigate('projects')} variant="primary">
              View Projects
            </Button>
            <Button onClick={() => onNavigate('contact')} variant="outline">
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
