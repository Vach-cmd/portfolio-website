import { useEffect, useRef, useState } from 'react';
import { Trophy, Calendar, Award, Theater, MapPin } from 'lucide-react';

const Achievements = () => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLElement>(null);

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

    const achievements = [
        {
            title: "First Place – State PPT Presentation Competition",
            event: "Jnana Vignana Tantragnana Mela",
            date: "February 19-20, 2020",
            location: "Sri Kshetra Adichunchanagiri",
            description: "At the Jnana Vignana Tantragnana Mela, our team won 1st place in the state-level PPT presentation contest. It was my first big achievement and a huge confidence boost.",
            icon: Trophy,
            badge: "1st Place",
            badgeColor: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300",
            image: "/images/jvtm-award.jpg"
        },
        {
            title: "CellStrat Hackathon – First Place",
            event: "Cellverse Hackathon by CellStrat",
            date: "March 8, 2025",
            location: "Innovation Challenge",
            description: "We won 1st place in the Cellverse Hackathon for building an AI-powered surgical assistance system. The system helps trainees improve with real-time feedback on surgical steps and creates awareness about surgical procedures.",
            icon: Award,
            badge: "Winner",
            badgeColor: "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300",
            image: "/images/cellstrat-hackathon.jpg"
        },
        {
            title: "Final Year Project Exhibition – Second Place",
            event: "Final Year Project Exhibition",
            date: "November 4, 2025",
            location: "BIT",
            description: "Our major project RetentionAI secured 2nd place at the Final Year Project Exhibition. RetentionAI is a churn prediction system using ML, NLP, and XAI to help businesses identify at-risk users and improve customer retention.",
            icon: Trophy,
            badge: "2nd Place",
            badgeColor: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300",
            image: "/images/major-project-presentation.jpg"
        },
        {
            title: "Theatre & Performing Arts",
            event: "Ranga Samskruthi - Theatrical Club",
            date: "Throughout Engineering",
            location: "BIT",
            description: "Throughout my engineering journey, I was an active member of the theatrical club Ranga Samskruthi, regularly performing in stage plays. Theatre has played a big role in shaping my confidence, creativity, and teamwork.",
            icon: Theater,
            badge: "Passion",
            badgeColor: "bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300",
            image: "/images/achievement-theatre.png"
        }
    ];

    return (
        <section
            ref={ref}
            id="achievements"
            className="py-20 bg-blue-50 dark:bg-gray-800 transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-gray-900 dark:text-white mb-4">
                            Achievements & Recognition
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                            Celebrating milestones, competitions, and creative pursuits that shaped my journey
                        </p>
                    </div>

                    {/* Achievements Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {achievements.map((achievement, index) => (
                            <div
                                key={index}
                                className={`bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-minimal hover:shadow-minimal-lg transition-all duration-300 group ${isVisible ? 'animate-fade-in' : ''
                                    }`}
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                {/* Achievement Image */}
                                <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-gray-700">
                                    <img
                                        src={achievement.image}
                                        alt={achievement.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    <div className="absolute top-4 right-4">
                                        <div className={`${achievement.badgeColor} px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm flex items-center gap-2`}>
                                            <achievement.icon className="w-4 h-4" />
                                            {achievement.badge}
                                        </div>
                                    </div>
                                </div>

                                {/* Achievement Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 text-sm mb-3 flex-wrap">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            <span>{achievement.date}</span>
                                        </div>
                                        {achievement.location && (
                                            <div className="flex items-center gap-2">
                                                <MapPin className="w-4 h-4" />
                                                <span>{achievement.location}</span>
                                            </div>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                        {achievement.title}
                                    </h3>

                                    <p className="text-base font-medium text-blue-600 dark:text-blue-400 mb-3">
                                        {achievement.event}
                                    </p>

                                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                                        {achievement.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
