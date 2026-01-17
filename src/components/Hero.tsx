import React, { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download, MapPin } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToEducation = () => {
    const educationSection = document.getElementById('education');
    if (educationSection) {
      educationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    try {
      const link = document.createElement('a');
      link.href = '/Vachana_resume.pdf';
      link.download = 'Vachana_A_Resume.pdf';
      link.setAttribute('target', '_blank');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Resume download failed:', error);
      window.open('/Vachana_resume.pdf', '_blank');
    }
  };

  return (
    <section id="home" className="min-h-screen bg-blue-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="min-h-screen flex items-center">
          <div className={`w-full transition-all duration-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Content */}
              <div className="order-2 lg:order-1">
                <div className="mb-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Available for opportunities
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-gray-900 dark:text-white mb-6 leading-tight">
                  Vachana A
                </h1>

                <h2 className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-6 font-medium">

                </h2>

                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-lg">
                  Always exploring, building, and pushing boundaries, I aim to develop solutions that make a real difference.
                </p>

                <div className="flex items-center gap-6 text-gray-500 dark:text-gray-400 mb-8">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>Bangalore, India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>avachana0@gmail.com</span>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-4 mb-8">
                  <a
                    href="https://github.com/Vach-cmd"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/vachana-a-130602277"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:avachana0@gmail.com"
                    className="p-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={scrollToEducation}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
                  >
                    View My Work
                  </button>
                </div>
              </div>

              {/* Photo */}
              <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
                <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-minimal-lg border-4 border-gray-100 dark:border-gray-800">
                  <img
                    src="/images/profile.jpg"
                    alt="Vachana A"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="text-center mt-16">
              <button
                onClick={scrollToEducation}
                className="flex flex-col items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors duration-200"
                aria-label="Scroll down"
              >
                <span className="text-xs font-medium mb-2">Scroll to explore</span>
                <ArrowDown className="w-5 h-5 animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;