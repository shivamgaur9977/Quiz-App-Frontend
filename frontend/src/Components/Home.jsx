import '../CSS/Home.css';
import Nav from '../Component Helper/CommonHelper/Navbar';
import PromotionalCard from '../Component Helper/HomeHelper/PromotionalCard';
import SkillCard from '../Component Helper/HomeHelper/SkillCard';
import TestomonialCard from '../Component Helper/HomeHelper/TestomonialCard';
import UpperCard from '../Component Helper/HomeHelper/UpperCard';
import { useNavigate } from 'react-router-dom';

export default function Home({ currUser }) {
    let navigate = useNavigate();
    let languages = ["Javascript", "Python", "Java", "C++", "Go", "Rust"];
    let frontendTechnologies = ["React", "Veu", "Angular", "Typescript", "Next.js"];
    let backendTechnologies = ["Node.js", "Django", "Spring Boot", "PostgreSQL", "MongoDB"];
    let extraTechnologies = ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"];

    let startPage = () => {
        let navigatePath = currUser ? '/select-domain': "/login";
        navigate(navigatePath);
    };

    return (
        <>
            {/* <!-- Navigation --> */}
            <Nav currUser={currUser} />

            {/* <!-- Hero Section --> */}
            <section className="hero-section-container hero-background-animation">
                <div className="hero-content-wrapper fade-in-up">
                    <div className="hero-text-content">
                        <h1 className="hero-main-headline">Ace Your Tech Interview</h1>
                        <p className="hero-subtitle-text">
                            Master coding interviews with 10,000+ curated questions, real company scenarios,
                            and AI-powered feedback. Land your dream job at top tech companies.
                        </p>

                        <div className="hero-stats-container">
                            <UpperCard number={"10K+"} label={"Questions"} />
                            <UpperCard number={"500+"} label={"Companies"} />
                            <UpperCard number={"95%"} label={"Success Rate"} />
                        </div>

                        <div className="hero-action-buttons">
                            <button className="primary-cta-button" onClick={startPage}>
                                🚀 Start Free Trial
                            </button>
                            <a href="#demo" className="secondary-cta-button">
                                <i className="fa-solid fa-play"></i> Watch Demo
                            </a>
                        </div>
                    </div>

                    <div className="hero-visual-content">
                        <div className="animated-quiz-mockup">
                            <div className="mockup-question-card">
                                <div className="mockup-question-text">
                                    What's the time complexity of QuickSort?
                                </div>
                                <div className="mockup-answer-option">O(n)</div>
                                <div className="mockup-answer-option correct">O(n log n) average</div>
                                <div className="mockup-answer-option">O(n²) always</div>
                                <div className="mockup-answer-option">O(log n)</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Features Section --> */}
            <section id="features" className="tech-skills-features-section">
                <div className="features-container">
                    <div className="features-section-header">
                        <h2 className="features-main-title">Everything You Need to Succeed</h2>
                        <p className="features-subtitle">
                            Comprehensive preparation tools designed by industry experts and successful candidates
                        </p>
                    </div>

                    <div className="features-grid-layout">
                        <PromotionalCard icon={"🧠"} title={"AI-Powered Learning"} description={"Personalized study paths and real-time feedback based on your performance and learning style."} />
                        <PromotionalCard icon={"💼"} title={"Real Company Questions"} description={"Questions from Google, Microsoft, Amazon, Meta, Apple, and 500+ other tech companies."} />
                        <PromotionalCard icon={"⚡"} title={"Live Coding Environment"} description={"Practice in a real IDE with syntax highlighting, debugging tools, and multiple language support."} />
                        <PromotionalCard icon={"📊"} title={"Performance Analytics"} description={"Track your progress with detailed analytics, identify weak areas, and monitor improvement."} />
                        <PromotionalCard icon={"🎯"} title={"Mock Interviews"} description={"Simulate real interview conditions with timed sessions and behavioral question practice."} />
                        <PromotionalCard icon={"🏆"} title={"Expert Solutions"} description={"Learn multiple approaches with detailed explanations from senior engineers at top companies."} />
                    </div>
                </div>
            </section>

            {/* <!-- Tech Stack Section --> */}
            <section id="tech-stack" className="tech-stack-showcase-section">
                <div className="tech-stack-container">
                    <h2 className="tech-stack-title">Master Every Tech Stack</h2>
                    <p className="tech-stack-subtitle">
                        Comprehensive coverage of all major programming languages and technologies
                    </p>

                    <div className="tech-categories-grid">
                        <SkillCard title={"Programming Languages"} skills={languages} />
                        <SkillCard title={"Frontend Technologies"} skills={frontendTechnologies} />
                        <SkillCard title={"Backend & Databases"} skills={backendTechnologies} />
                        <SkillCard title={"Cloud & DevOps"} skills={extraTechnologies} />
                    </div>
                </div>
            </section>

            {/* <!-- Testimonials Section --> */}
            <section id="testimonials" className="user-testimonials-section">
                <div className="testimonials-container">
                    <div className="testimonials-header">
                        <h2 className="testimonials-title">Success Stories</h2>
                    </div>

                    <div className="testimonials-grid">
                        <TestomonialCard
                            quote={"TechPrep Pro helped me land a senior engineer role at Google. The AI-powered practice was incredibly effective!."}
                            avatar={"A"}
                            name={"Arjun Sharma"}
                            role={"Senior SDE at Google"}
                        />
                        <TestomonialCard
                            quote={"The mock interviews were game-changing. I felt completely prepared for my Microsoft interview."}
                            avatar={"P"}
                            name={"Priy Patel"}
                            role={"SDE-IT at Microsoft"}
                        />
                        <TestomonialCard
                            quote={"From startup to FAANG in 3 months! The personalized learning path made all the difference."}
                            avatar={"R"}
                            name={"Rahul Kumar"}
                            role={"SDE at Amazon"}
                        />
                    </div>
                </div>
            </section>
        </>
    )
}