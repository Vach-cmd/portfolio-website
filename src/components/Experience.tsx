import React, { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Briefcase, GraduationCap, Users, Trophy, Star, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: "Research Intern",
    company: "Indian Institute of Science (IISc), Bengaluru",
    location: "Bengaluru, India",
    period: "January 2026 – Present",
    type: "work",
    link: "https://share.google/2WF7as8eaqtQQelLs",
    description: [
      "Working on an ongoing research project involving remote sensing and computer vision using satellite imagery",
      "Applying image processing and segmentation techniques to analyze agricultural data with emphasis on orchard plantation monitoring",
      "Contributing to cutting-edge research in satellite image analysis for agricultural applications"
    ],
    technologies: ["Python", "OpenCV", "Computer Vision", "Remote Sensing", "Satellite Image Analysis"]
  },
  {
    title: "B.E. in Artificial Intelligence and Machine Learning",
    company: "Bangalore Institute of Technology",
    location: "Bengaluru, India",
    period: "Expected May 2026",
    type: "education",
    link: "https://bit-bangalore.edu.in/",
    description: [
      "Pursuing Bachelor's degree in AI and Machine Learning with GPA: 8.7",
      "Developing expertise in machine learning algorithms and AI applications",
      "Engaged in research projects and practical implementations of AI solutions"
    ],
    technologies: ["Python", "Machine Learning", "Data Structures", "Algorithms", "NLP"],
    gpa: "8.7"
  },
  {
    title: "II PU State Board",
    company: "Mangalore Independent PU College",
    location: "Bengaluru, India",
    period: "2020 - 2022",
    type: "education",
    link: "https://www.mpuc.ac.in/",
    description: [
      "Completed Pre-University Course with 94.6% marks",
      "Strong foundation in Mathematics and Science subjects"
    ],
    technologies: ["Mathematics", "Physics", "Chemistry", "Biology"],
    percentage: "94.6%"
  },
  {
    title: "CBSE Class-10",
    company: "Vidyaniketan Public School",
    location: "Bengaluru, India",
    period: "2010 - 2020",
    type: "education",
    link: "https://vidyaniketan.edu.in/",
    description: [
      "Completed secondary education with 86.4% marks",
      "Built strong fundamentals across all subjects"
    ],
    technologies: ["Mathematics", "Science", "English", "Social Studies"],
    percentage: "86.4%"
  },
  {
    title: "AI Intern",
    company: "MirrorPhotos LLC",
    location: "Remote",
    period: "August 2025",
    type: "work",
    link: "https://share.google/hEWNigEJ72rHK8vsp",
    description: [
      "Contributed to the development of Shaale.ai, an AI-powered Kannada learning platform",
      "Helped in redesigning the website to enhance user experience and expanded vocabulary and learning modules",
      "Integrated AI-driven features and visuals to create engaging, game-based language learning experiences"
    ],
    technologies: ["React", "Vercel", "MidJourney", "Replicate", "Git"]
  },
  {
    title: "AI Developer Intern",
    company: "CellStrat Information Systems Pvt. Ltd.",
    location: "Remote",
    period: "Apr - May 2025",
    type: "work",
    link: "https://www.linkedin.com/company/cellstrat/",
    description: [
      "Developed a real-time, AI-powered Virtual Triage Assistant that simulates human nurse interaction using multimodal inputs",
      "Implemented interactive user interfaces to display live chat transcripts and system events for real-time monitoring",
      "Incorporated dynamic session tools to support seamless patient engagement"
    ],
    technologies: ["Model Integration", "System Design", "Tailwind CSS", "AI/ML", "Python"]
  },
  {
    title: "Event Lead",
    company: "NODEDOTAI",
    location: "Bengaluru, India",
    period: "Dec 2023 - April 2025",
    type: "leadership",
    link: "https://www.instagram.com/nodedotai?igsh=MWtxNHM3dzdkaHIzYg==",
    description: [
      "Led the events team ensuring smooth execution of cultural events",
      "Led inclusive language initiatives to support non-Kannadiga students in learning Kannada and integrating into campus culture",
      "Brought innovative event ideas to elevate club activities with fresh and engaging experiences"
    ],
    technologies: ["Leadership", "Event Management", "Community Engagement", "Communication"]
  }
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'work':
      return <Briefcase className="w-6 h-6" />;
    case 'education':
      return <GraduationCap className="w-6 h-6" />;
    case 'leadership':
      return <Users className="w-6 h-6" />;
    case 'project':
      return <Trophy className="w-6 h-6" />;
    default:
      return <Briefcase className="w-6 h-6" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'work':
      return 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400';
    case 'education':
      return 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400';
    case 'leadership':
      return 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400';
    case 'project':
      return 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400';
    default:
      return 'bg-gray-100 dark:bg-gray-900/30 text-gray-600 dark:text-gray-400';
  }
};

const Education: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const educationData = experiences.filter(exp => exp.type === 'education');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="education" className="py-20 bg-blue-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-gray-900 dark:text-white mb-4">
              Education
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              An overview of my academic background, from school to college.
            </p>
          </div>

          {/* Enhanced Education Timeline */}
          <div className="space-y-8">
            {educationData.map((experience, index) => (
              <div
                key={index}
                className={`bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-minimal hover:shadow-minimal-lg transition-all duration-300 ${isVisible ? 'animate-fade-in' : ''
                  }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                        {getTypeIcon(experience.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                          {experience.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
                            {experience.company}
                          </p>
                          {experience.link && (
                            <a
                              href={experience.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                              aria-label={`Visit ${experience.company}`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-500 dark:text-gray-400 mb-6">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5" />
                        <span>{experience.period}</span>
                      </div>
                      {(experience.gpa || experience.percentage) && (
                        <div className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-medium">
                          <Star className="w-4 h-4" />
                          {experience.gpa ? `GPA: ${experience.gpa}` : experience.percentage}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 bg-indigo-50/80 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-xl text-sm font-medium border border-indigo-200/50 dark:border-indigo-800/50 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/50 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Education };

const Experience: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const experienceData = experiences.filter(exp => exp.type !== 'education');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="experience" className="py-20 bg-blue-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-gray-900 dark:text-white mb-4">
              Experience
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              My professional journey through internships, leadership roles, and key achievements
            </p>
          </div>

          {/* Enhanced Experience Timeline */}
          <div className="space-y-8">
            {experienceData.map((experience, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-gray-900 rounded-lg p-8 shadow-minimal hover:shadow-minimal-lg transition-all duration-300 ${isVisible ? 'animate-fade-in' : ''
                  }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-lg ${getTypeColor(experience.type)}`}>
                        {getTypeIcon(experience.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                          {experience.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <p className="text-lg font-medium text-blue-600 dark:text-blue-400">
                            {experience.company}
                          </p>
                          {experience.link && (
                            <a
                              href={experience.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                              aria-label={`Visit ${experience.company}`}
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-gray-500 dark:text-gray-400 mb-6">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5" />
                        <span>{experience.period}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <ul className="space-y-4">
                    {experience.description.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-start gap-4 text-base sm:text-lg text-slate-600 dark:text-slate-300"
                      >
                        <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full mt-2.5 flex-shrink-0"></div>
                        <span className="leading-relaxed font-light">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 bg-indigo-50/80 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-xl text-sm font-medium border border-indigo-200/50 dark:border-indigo-800/50 hover:bg-indigo-100/80 dark:hover:bg-indigo-900/50 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;