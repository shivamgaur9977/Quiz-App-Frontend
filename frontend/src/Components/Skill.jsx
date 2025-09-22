import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Heading from "../Component Helper/Signup Helper/Heading";
import axios from "axios";
import ErrorMessage from "../Component Helper/CommonHelper/ErrorMessage";
import ProgressBar from "../Component Helper/CommonHelper/ProgressBar";
import customErrMsg from "../Component Helper/CustomErrMsg";
import Loader from "../Component Helper/CommonHelper/Loader";
import BackBtn from "../Component Helper/CommonHelper/BackBtn";

export default function Skill({ selectedDomain, selectedSkill, setSelectedSkill, setLoading, loading, setErrorMsg, errorMsg }) {
    let navigate = useNavigate();

    let [allSkills, setAllSkills] = useState();

    useEffect(() => {
        setLoading(true);
        let fetchData = async () => {
            try {
                let res = await axios.get(`http://195.35.20.207:8090/skills?domain_id=${selectedDomain.domain_id}`);
                setAllSkills(res.data);
            } catch (err) {
                //Custom Error Message setting up:-
                if (err.message == "Cannot read properties of undefined (reading 'domain_id')") {
                    err.message = "You have not selected the domain! Please Select a Domain";
                    navigate("/select-domain");
                };
                // customErrMsg(err.message);
                setErrorMsg(err.message);
                console.log("There is error occured", err);
            }
            setLoading(false);
        }
        fetchData();
    }, []);

    let handleSelectChanges = (event) => {
        let id = event.target.value;
        let choosenSkill = allSkills.filter((skill) => skill.skill_id == id);
        setSelectedSkill(choosenSkill[0]);
    }

    let handleSubmition = (event) => {
        event.preventDefault();
        navigate("/disclaimer");
    }

    return (
        <div className="container">
            {/* {errorMsg && <ErrorMessage message={errorMsg} />} */}
            <ProgressBar loading={loading} />
            <BackBtn path={"/select-domain"}/>
            <div className="header">
                <div className="header-icon">🚀</div>
                <Heading heading={"Choose Your Skill"} para={"Select your Skill of your domain"} />
                <p className="description">Pick the domain that matches your interests and career goals. We'll customize your experience accordingly.</p>
            </div>
            <div className="form-section">
                <form id="domainForm" onSubmit={handleSubmition}>
                    <div className="form-group">
                        <label htmlFor="domainSelect">Select Your Skill :</label>
                        <div className="select-wrapper">
                            <select id="domainSelect" name="domain" onChange={handleSelectChanges}>
                                <option value="">-- Choose a Skill --</option>
                                {allSkills && allSkills.map((skill, idx) => {
                                    return <option key={idx} value={skill.skill_id}>{skill.skill_name}</option>
                                })}
                            </select>
                            <div className="select-icon">▼</div>
                        </div>
                    </div>

                    <div className="action-buttons">
                        <button type="submit" className="btn btn-primary" id="continueBtn" disabled={selectedSkill ? false : true}>
                            <span>Continue</span>
                            <span>→</span>
                        </button>
                        {/* <BackBtn path="/quiz-details"/> */}
                    </div>
                </form>
            </div>
            <Loader loading={loading}/>
        </div>
    )
}