import axios from "axios";

let getAdaptiveQuestions = async (adaptiveFetched, setAdaptiveFetched, setQuestions, setCurrentQ, selectedSkill) => {
    if (!adaptiveFetched) {
        try {
            let response = await axios.get(`http://195.35.20.207:8090/next_adaptive_questions?test_id=153&skill_id=${selectedSkill.skill_id}`);
            let adaptiveQuestions = response.data.questions;
            //Naye Questions set kr rhe hai:-
            // setAdaptiveQuestions(response.data.questions);
            setQuestions((prevQuestions) => {
                return [...prevQuestions, ...adaptiveQuestions];
            });
            setAdaptiveFetched(true);
            // RecordedQuestions ko bhi extend karo naye questions ke liye
                 //setRecordedQuestions((prev) => [...prev, ...Array(adaptiveQuestions.length).fill(false)]);
            // Next question pe move karo
            setCurrentQ((prev) => prev + 1);
            return response.status;
        } catch (error) {
            let err = {
                statusCode: error.status,
                message: error.message
            };
            return err;
            console.log("Error fetching adaptive questions ", error)
        }
    } else {
        try {
            let res = await axios.get("http://195.35.20.207:8090/generate_report?test_id=153");
            return res;
        } catch (err) {
            console.log("There is some error occured in submit the answer:- ", err);
        }
        // navigate("/submit-test")
    }
};

export default getAdaptiveQuestions;