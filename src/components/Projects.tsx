import { Github, Calendar, Award } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "RETENTION AI",
      subtitle: "Major Project, BIT (2025)",
      description: "Built an AI system to predict app uninstalls using ML models (Random Forest, XGBoost), with SHAP for explainability, delivering a dashboard of actionable insights to improve retention and reduce drop-offs.",
      technologies: ["Python", "Machine Learning", "Random Forest", "XGBoost", "SHAP", "SMTP"],
      status: "Major Project",
      year: "2025",
      image: "/images/retention-ai.png",
      github: "https://github.com/Vach-cmd/Retention-AI"
    },
    {
      title: "AI-ASSISTED SURGICAL TRAINING SYSTEM",
      subtitle: "Cellverse Hackathon, 2025 (Winners)",
      description: "Built an AI-powered model to analyze cataract surgery requirements and recommend suitable procedures, to aid in surgical execution, improving precision and decision-making.",
      technologies: ["Python", "Streamlit", "PyTorch", "Mistral", "YOLO", "MediaPipe"],
      status: "Winner",
      year: "2025",
      image: "/images/surgical-training.png",
      github: "https://github.com/Vach-cmd/Cellverse"
    },
    {
      title: "SMART CARD",
      subtitle: "HACKOTHSAVA (2024)",
      description: "Developed a smart card system with NFC for seamless, contactless data exchange, enhancing information access and retrieval efficiency.",
      technologies: ["MySQL", "Python", "JavaScript", "NFC"],
      status: "Completed",
      year: "2024",
      image: "/images/smart-card.png",
      github: "https://github.com/Vach-cmd/Smart-card"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-blue-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A showcase of innovative  projects built while learning, experimenting, and pushing my skills.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  {project.status === "Winner" && (
                    <div className="flex items-center space-x-1 bg-yellow-100 dark:bg-yellow-900/90 text-yellow-800 dark:text-yellow-300 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm">
                      <Award className="w-3 h-3" />
                      <span>Winner</span>
                    </div>
                  )}
                  {project.status === "Major Project" && (
                    <div className="bg-blue-100 dark:bg-blue-900/90 text-blue-800 dark:text-blue-300 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm">
                      Major Project
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">{project.year}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 font-medium">
                  {project.subtitle}
                </p>

                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-sm"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;