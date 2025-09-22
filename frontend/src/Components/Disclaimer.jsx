import BackBtn from '../Component Helper/CommonHelper/BackBtn';
import ErrorMessage from '../Component Helper/CommonHelper/ErrorMessage';
import Loader from '../Component Helper/CommonHelper/Loader';
import ProgressBar from '../Component Helper/CommonHelper/ProgressBar';
import Agreement from '../Component Helper/DisclaimerHelper/Agreement';
import ListedCard from '../Component Helper/DisclaimerHelper/ListedCard';
import PlanerCard from '../Component Helper/DisclaimerHelper/PlanerCard';
import '../CSS/Disclaimer.css';

export default function Disclaimer({ selectedDomain, selectedSkill, setQuestions, setTestDetails, errorMsg, setErrorMsg, loading, setLoading }) {

    let serviceText = [
        "Interactive quiz questions with multiple difficulty levels",
        "Performance tracking and progress analytics",
        "Industry-specific interview questions",
        "Tips and strategies for successful interviews",
        "Mock interview simulations"
    ];

    let currAccuracy = "While we strive to provide accurate and up-to-date content, we make no warranties regarding the completeness, accuracy, or reliability of the information provided in the App. The content is for educational purposes only and should not be considered as professional career advice.";
    let PrivacyText = "Your privacy is important to us. We collect and use your personal information in accordance with our Privacy Policy, which is incorporated into these Terms by reference. By using the App, you consent to the collection and use of your information as outlined in our Privacy Policy.";

    let responsibilitiesText = [
        "Provide accurate and truthful information when creating an account",
        "Use the App only for lawful purposes and in accordance with these terms",
        "Not attempt to reverse engineer, modify, or distribute the App",
        "Respect intellectual property rights of all content within the App",
        "Not share your account credentials with others"
    ];

    let liabilityText = "To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the App, even if we have been advised of the possibility of such damages.";
    let contactInfo = "If you have any questions about these Terms and Conditions, please contact us at support@interviewquizapp.com or through the in-app support feature.";

    return (
        <div className="dislaimer-container">
            <ProgressBar loading={loading}/>
            {errorMsg && <ErrorMessage message={errorMsg}/>}
            <div className="dislaimer-header" style={{display: "inline"}}>
                <BackBtn path={"/select-skill"}/>
                <h1>Terms and Conditions</h1>
                <p>Interview Preparation Quiz App</p>
            </div>

            <div className="content-area">

                <h2>1. Acceptance of Terms</h2>
                <p>By downloading, installing, or using the Interview Preparation Quiz App ("the App"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use the App.</p>

                <ListedCard
                    heading={"2. Description of Service"}
                    para={"Our Interview Preparation Quiz App provides users with practice questions, mock interviews, and educational content designed to help prepare for job interviews across various industries and roles. The App includes features such as:"}
                    listItems={serviceText}
                />
                <ListedCard
                    heading={"3. User Responsibilities"}
                    para={"As a user of the App, you agree to:"}
                    listItems={responsibilitiesText}
                />
                <PlanerCard
                    heading={"4. Privacy Policy"}
                    para={PrivacyText}
                />
                <PlanerCard
                    heading={"5. Content Accuracy"}
                    para={currAccuracy}
                />
                <PlanerCard
                    heading={"8. Limitation of Liability"}
                    para={liabilityText}
                />
                <PlanerCard
                    heading={"11. Contact Information"}
                    para={contactInfo}
                />
                <p><strong>Last updated:</strong> September 2025</p>
            </div>

            {/* Agreement CheckBox:- */}
            <Agreement selectedSkill={selectedSkill} setQuestions={setQuestions} setTestDetails={setTestDetails} errorMsg={errorMsg} setErrorMsg={setErrorMsg} setLoading={setLoading}/>
            <Loader loading={loading}/>
        </div>

    )
}