import React, { useState, useRef } from "react";
import "../CSS/Test.css";
import Mic from "../Component Helper/TestHelper/Mic";
import Timer from "../Component Helper/TestHelper/Timer";
import Question from "../Component Helper/TestHelper/Question";
import submitAnswer from "../Component Helper/SubmitAnswer";
import { useAsyncError } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import getAdaptiveQuestions from "../Component Helper/GetAdaptiveQuestions";
import Loader from "../Component Helper/CommonHelper/Loader";
import ErrorMessage from "../Component Helper/CommonHelper/ErrorMessage";
import ProgressBar from "../Component Helper/CommonHelper/ProgressBar";

const Test = ({ selectedSkill, questions, testDetails, setQuestions, setTestScore, loading, setLoading, errorMsg, setErrorMsg }) => {
    let navigate = useNavigate();
    const [agreed, setAgreed] = useState(false);
    const [showTest, setShowTest] = useState(false);
    const [adaptiveFetched, setAdaptiveFetched] = useState(false);
    

    // test states
    const [currentQ, setCurrentQ] = useState(0);
    const [isRecording, setIsRecording] = useState(false);
    const [micUsed, setMicUsed] = useState(false);
    const [mediaRecorder, setMediaRecorder] = useState(null);
    const [chunks, setChunks] = useState([]);
    const [status, setStatus] = useState("Click mic to start recording");

    const streamRef = useRef(null);
    const pendingAction = useRef(null);
    // const recorder = new MediaRecorder(stream);
    // const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });

    // ---------------- Navigation ----------------
    const handleNext = () => {
        if (isRecording) {
            pendingAction.current = "next";
            mediaRecorder.stop();
            //If user press the next button without pause the audio recording:-
            //submitAnswer(questions[currentQ].question_id, blob, "1c773808-a6c9-440e-9dc8-0520e3290584", testDetails.test_id, selectedSkill.skill_id);
        } else {
            goToNext();
        }
    };

    const handleSubmit = () => {
        if (isRecording) {
            pendingAction.current = "submit";
            mediaRecorder.stop();
        } else {
            if (currentQ === questions.length - 1) {
                finalizeTest(); // last question → test submit
            } else {
                saveAnswer(); // middle questions → sirf answer save
            }
        }
    };

    const saveAnswer = () => {
        console.log(`📩 Answer saved for Q${currentQ + 1}`);
        //Submiting the each answer:-
        submitAnswer(questions[currentQ].question_id, blob, "1c773808-a6c9-440e-9dc8-0520e3290584", testDetails.test_id, selectedSkill.skill_id);
        setMicUsed(false);
    };

    const goToNext = () => {
        if (currentQ < questions.length - 1) {
            setCurrentQ((prev) => prev + 1);
            resetStateForNextQuestion();
        } else {
            console.log("✅ No more questions. End of test.");
        }
    };

    const resetStateForNextQuestion = () => {
        setIsRecording(false);
        setMicUsed(false);
        setMediaRecorder(null);
        setChunks([]);
        setStatus("Click mic to start recording");
    };

    const finalizeTest = async () => {
        setLoading(true);
        let res = await getAdaptiveQuestions(adaptiveFetched, setAdaptiveFetched, setQuestions, setCurrentQ, selectedSkill)
        if (res.status == 200) {
            setTestScore(res.data);
            navigate('/submit-test');
        }else {
            setErrorMsg(res.message);
        }
        setLoading(false);
    };


    // Test Screen
    return (
        <div className="test-container">
            {errorMsg && <ErrorMessage message={errorMsg}/>}
            <ProgressBar loading={loading}/>
            {/* Header */}
            <div className="test-header">
                <div className="header-content">
                    <div className="user-info">
                        <div className="user-name">
                            <div className="user-icon">👤</div>
                            <span id="userName">Rahul Sharma</span>
                        </div>
                        <div className="user-skill" id="userSkill">
                            {selectedSkill?.skill_name || "JavaScript"}
                        </div>
                    </div>
                </div>
                <Timer />
            </div>

            {/* Question */}
            {questions.length && (
                <Question currentQ={currentQ} questions={questions} />
            )}

            {/* Mic */}
            <div className="test-btns">
                {questions && (
                    <Mic
                        selectedSkill={selectedSkill}
                        questions={questions}
                        currentQ={currentQ}
                        isRecording={isRecording}
                        micUsed={micUsed}
                        streamRef={streamRef}
                        chunks={chunks}
                        setChunks={setChunks}
                        setIsRecording={setIsRecording}
                        setStatus={setStatus}
                        setMicUsed={setMicUsed}
                        goToNext={goToNext}
                        finalizeTest={finalizeTest}
                        setMediaRecorder={setMediaRecorder}
                        mediaRecorder={mediaRecorder}
                        status={status}
                        pendingAction={pendingAction}
                        testDetails={testDetails}
                    />
                )}

                {/* Action Buttons */}
                <div className="action-buttons">
                    {/* Next Button: disable on last question */}
                    <button className={"btn"} onClick={handleNext} disabled={currentQ === questions.length - 1}>Next</button>
                    {/* Submit Button:
              - Enable only when mic used
              - Before last question: save answer
              - On last question: finalize test */}
                    {currentQ === questions.length - 1 &&
                        <button onClick={handleSubmit} className="action-btn submit-btn">Submit Answers</button>
                    }
                </div>
            </div>
            <Loader loading={loading}/>
        </div>
    );
};

export default Test;
