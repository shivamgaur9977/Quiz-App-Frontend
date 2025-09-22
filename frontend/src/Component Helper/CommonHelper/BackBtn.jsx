import { useNavigate } from "react-router-dom";
import '../../CSS/BackBtn.css'

export default function BackBtn({ path }) {
    let navigate = useNavigate();

    let openBackPage = () => {
        navigate(`${path}`);
    };

    return (
        <button className="btn-back-for-all-pages" onClick={openBackPage}>
            <i className="fas fa-arrow-left me-2"></i>
        </button>
    )
}