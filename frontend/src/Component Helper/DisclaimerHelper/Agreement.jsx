import axios from "axios";
import { useState } from "react";
import { useNavigate } from 'react-router-dom'


export default function Agreement({ selectedSkill, setQuestions, setTestDetails, errorMsg, setErrorMsg, setLoading }) {
    let navigate = useNavigate();
    let [isAgree, setIsAgree] = useState(false);

    let handleCheckBox = (event) => {
        setIsAgree(event.target.checked);
    }

    let handleClick = () => {
        setLoading(true);
        let getQuestions = async () => {
            try {
                // let user = localStorage.getItem("currUser");
                // let loggedInUser = JSON.parse(user);

                let res = await axios.post("http://195.35.20.207:8090/start_initial_quiz",
                    { user_id: "443703d0-726c-4fde-9e49-aa08a9a3fc74", skill_id: selectedSkill.skill_id },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer YOUR_TOKEN_HERE'
                        }
                    }
                );

                navigate('/test');
                setTestDetails(res.data);
                setQuestions(res.data.questions);
                navigate("/test");
                setLoading(false);

            } catch (err) {
                setLoading(false);
                if(err.message == "Cannot read properties of undefined (reading 'skill_id')") {
                    setErrorMsg("You have not Selected Skill! please Select a Skill");
                    navigate("/select-skill");
                };
                console.log("Error:", err);
            }
        }

        getQuestions();

    }

    return (
        <div className="fixed-bottom">
            <div className="checkbox-container">
                <input type="checkbox" id="agreeCheckbox" onChange={handleCheckBox} />
                <label htmlFor="agreeCheckbox">I have read and agree to the Terms and Conditions</label>
            </div>
            <button className={`next-btn ${isAgree && "enabled"}`} id="nextBtn" onClick={handleClick}>Continue</button>
        </div>
    )
}