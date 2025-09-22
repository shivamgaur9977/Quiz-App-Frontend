import LaptopChromebookIcon from '@mui/icons-material/LaptopChromebook';
import { useNavigate } from "react-router-dom";

export default function Nav({ currUser }) {
    let navigate = useNavigate();

    let handleClick = (event) => {
        event.preventDefault();
        navigate("/quiz-details")
    }

    return (
        <nav className="tech-interview-navbar">
            <div className="navbar-container">
                <a className="brand-logo" onClick={handleClick}>
                    {/* <LaptopChromebookIcon/> */}
                    <i className="fa-solid fa-laptop-code fa-xl"></i> TechPrep Pro
                </a>
                <ul className="navbar-menu">
                    <li><a href="#features" className="navbar-link">Features</a></li>
                    <li><a href="#tech-stack" className="navbar-link">Tech Stack</a></li>
                    <li><a href="#testimonials" className="navbar-link">Success Stories</a></li>
                    <li><a href="#pricing" className="navbar-link">Pricing</a></li>
                    <li><a href={currUser ? "/quiz-details":"/login"} className="cta-button-navbar">Start Free Trial</a></li>
                </ul>
            </div>
        </nav>
    )
}