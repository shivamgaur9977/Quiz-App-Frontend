import { useEffect, useState } from 'react';
import SmallCard from '../Component Helper/QuizDetails Helper/SmallCard';
import axios from 'axios';
import '../CSS/Domain.css';
import Heading from '../Component Helper/Signup Helper/Heading';
import BackBtn from '../Component Helper/CommonHelper/BackBtn';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../Component Helper/CommonHelper/ProgressBar';
import Loader from '../Component Helper/CommonHelper/Loader';
import ErrorMessage from '../Component Helper/CommonHelper/ErrorMessage';

export default function Domain({ selectedDomain, setSelectedDomain, setLoading, loading, errorMsg, setErrorMsg }) {
    let navigate = useNavigate();
    let [allDomains, setAllDomains] = useState([]);
    //Write the code of the API here:-(in UseEffect)
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await axios.get('http://195.35.20.207:8090/domains');
                setAllDomains(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
                setErrorMsg(error.message);
                // alert(error.message);
                // navigate("/home");
            }
            setLoading(false);
        };
        fetchData();
    }, []);

    let handleSelectChanges = (event) => {
        let id = event.target.value;
        let choosenDomain = allDomains.filter((domain) => domain.domain_id == id);
        setSelectedDomain(choosenDomain[0]);
    }

    let handleSubmition = (event) => {
        event.preventDefault();
        navigate("/select-skill");
    }

    return (
        <>
            <div className="container">
                {errorMsg && <ErrorMessage message={errorMsg}/>}
                <ProgressBar loading={loading} />
                <BackBtn path="/quiz-details"/>
                <div className="header">
                    <div className="header-icon">🚀</div>
                    <Heading heading={"Choose Your Domain"} para={"Select your area of expertise to get started"} />
                    <p className="description">Pick the domain that matches your interests and career goals. We'll customize your experience accordingly.</p>
                </div>
                <div className="form-section">
                    <form id="domainForm" onSubmit={handleSubmition}>
                        <div className="form-group">
                            <label htmlFor="domainSelect">Select Your Domain:</label>
                            <div className="select-wrapper">
                                <select id="domainSelect" name="domain" onChange={handleSelectChanges}>
                                    <option value="">-- Choose a domain --</option>
                                    {allDomains && allDomains.map((domain, idx) => {
                                        return <option key={idx} value={domain.domain_id}>{domain.domain_name}</option>
                                    })}
                                </select>
                                <div className="select-icon">▼</div>
                            </div>
                        </div>

                        <div className="action-buttons">
                            <button type="submit" className="btn btn-primary" id="continueBtn" disabled={selectedDomain ? false : true}>
                                <span>Continue</span>
                                <span>→</span>
                            </button>
                            {/* <BackBtn path="/quiz-details"/> */}
                        </div>
                    </form>
                </div>
                <Loader loading={loading}/>
            </div>
            
        </>
    )
}