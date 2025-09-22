import { useNavigate } from 'react-router-dom';
import ScoreCard from '../Component Helper/SubmitTestHelper/ScoreCard';
import TextCard from '../Component Helper/SubmitTestHelper/TextCard';
import '../CSS/SubmitTest.css';

export default function SubmitTest({ testScore }) {
    let navigate = useNavigate();

    let retakeTest = () => {
        navigate("/quiz-details");
    }

    return (
        <div className="dashboard-container">
            <div className="gradient-header">
                <h1 className="dashboard-title">🎯 Test Results</h1>
                <p className="dashboard-subtitle">Comprehensive Performance Analysis</p>
            </div>

            <div className="dashboard-content">
                <div className="student-profile-card">
                    <div className="student-display-name">Rahul Sharma</div>
                    <div className="test-meta-info">Test Date: 10 Sept 2025</div>
                </div>

                <div className="performance-metrics-grid">
                    <ScoreCard value={testScore.overall_test_score} label={"Total Score"} text={"Overall Performance"} className={"animated-score-card total-score-card"} />
                    <ScoreCard value={testScore.correct_answers} label={"Correct Answers"} text={"Questions Solved"} className={"animated-score-card correct-answers-card"} />
                    <ScoreCard value={6} label={"Incorrect"} text={"Needs Improvement"} className={"animated-score-card incorrect-answers-card"} />
                    <ScoreCard value={testScore.accuracy_percentage} label={"Accuracy"} text={"Success Rate"} className={"animated-score-card accuracy-percentage-card"} />
                </div>

                <div className="overall-progress-section">
                    <h3 className="progress-section-heading">Overall Performance</h3>
                    <div className="animated-progress-container">
                        <div className="gradient-progress-bar">
                            85% Complete
                        </div>
                    </div>
                </div>

                <div className="subject-analysis-grid">
                    <div className="topic-performance-card">
                        <h3 className="performance-section-title">
                            <span className="strength-indicator-icon">💪</span>
                            Strengths
                        </h3>

                        {/* Strength */}
                        {testScore && testScore.aggregated_strengths.map((strength, idx) => {
                            return (<TextCard key={idx} text={strength} />)
                        })}
                    </div>
                    <div className="topic-performance-card">
                        <h3 className="performance-section-title">
                            <span className="improvement-indicator-icon">📈</span>
                            Areas to Improve
                        </h3>
                        {/* Weaknesses:- we are using same component for strength and weakness because both are looking like same */}
                        {testScore && testScore.aggregated_weaknesses.map((weakness, idx) => {
                            return (<TextCard key={idx} text={weakness} />)
                        })}

                    </div>

                    {/* <div className="personalized-recommendations-card">
                        <h3 className="recommendations-heading">📚 Personalized Recommendations</h3>
                        <ul className="improvement-suggestions-list">
                            <li>Focus more practice on Trigonometry - solve at least 5 problems daily</li>
                            <li>Review Calculus fundamentals and practice derivative problems</li>
                            <li>Work on Probability theory and practical applications</li>
                            <li>Continue strengthening your Algebra skills - you're doing great!</li>
                            <li>Practice mixed problems combining multiple concepts</li>
                            <li>Set a target of 90% accuracy for next test</li>
                        </ul>
                    </div> */}

                </div>
                <div className="dashboard-action-buttons">
                    <button className="interactive-button primary-action-button" onClick={retakeTest}>🔄 Retake Test</button>

                </div>
            </div>
        </div>
    )
}