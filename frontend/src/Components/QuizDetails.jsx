import { useNavigate } from 'react-router-dom';
import '../CSS/QuizDetails.css';
import BackBtn from '../Component Helper/CommonHelper/BackBtn';
import LargeCard from "../Component Helper/QuizDetails Helper/LargeCard"
import SmallCard from "../Component Helper/QuizDetails Helper/SmallCard"
import QuizDetailsText from '../Component Helper/QuizDetails Helper/QuizDetailsText';

export default function QuizDetails({ currUser }) {
    let paragraphs = [
        "Preparing for interviews can feel challenging, but our Interview Preparation Quiz is here to make the process smoother and more effective. Designed to help you practice in a structured, engaging way, this quiz features questions across a broad range of key areas, including aptitude, reasoning, technical concepts, and communication.",
        "Every question you attempt is carefully selected to reflect real-world interview scenarios and help you build the practical skills most employers look for. With each quiz attempt, you'll gain personalized feedback, detailed explanations, and clear insights into your strengths and areas for improvement.",
        "Whether you're a student preparing for campus placement drives, a working professional looking to make a career switch, or simply someone who wants to feel more confident during interviews, this quiz is a practical and accessible resource that empowers you to practice anytime, anywhere."
    ]
    let navigate = useNavigate();

    let getStartQuiz = () => {
        let navigatePath = currUser ? "/select-domain":"/login";
        navigate(navigatePath);
    };

    return (
        <div className="quiz-details-root">
            <div className="quiz-card-for-quiz-details">
                <div className="main-content mt-5">
                    <div className="hero-section-for-quiz-details mt-4">
                        <h1 className="hero-title">Unlock Your Interview Potential</h1>
                        <p className="hero-subtitle">Master your interviews with AI-powered practice questions and personalized feedback</p>

                        <div className="stats-section">
                            <SmallCard statNumber={"10k+"} statLabel={"Questions"} />
                            <SmallCard statNumber={"95%"} statLabel={"Success Rate"} />
                            <SmallCard statNumber={"50+"} statLabel={"Categories"} />
                            <SmallCard statNumber={"24/7"} statLabel={"Available"} />
                        </div>
                    </div>

                    <div className="feature-grid-for-quiz-details">
                        <LargeCard icon={"fa-solid fa-brain fa-lg"} title={"Smart Assessment"} description={"AI-powered questions that adapt to your skill level and learning pace"} />
                        <LargeCard icon={"fas fa-chart-line fa-lg"} title={"Progress Tracking"} description={"Detailed analytics to monitor your improvement over time"} />
                        <LargeCard icon={"fas fa-users fa-lg"} title={"Expert Feedback"} description={"Get personalized insights from industry professionals"} />
                    </div>

                    <div className="description-text">
                        {paragraphs.map((para) => {
                            return <QuizDetailsText text={para} key={paragraphs.indexOf(para)} />
                        })}
                    </div>

                    <div className="cta-section">
                        <div className="navigation-buttons">
                            {/* <BackBtn path={'/home'} /> */}
                            <button className="btn btn-custom btn-start" onClick={getStartQuiz}>
                                <i className="fas fa-play me-2"></i>Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}