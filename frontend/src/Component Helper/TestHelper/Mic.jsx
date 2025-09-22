import { useState } from "react";
import submitAnswer from "../SubmitAnswer";

export default function Mic({ selectedSkill, questions, currentQ, isRecording, micUsed, streamRef, chunks, setChunks, setIsRecording, setStatus, setMicUsed, goToNext, finalizeTest, setMediaRecorder, mediaRecorder, status, pendingAction, testDetails, setQuestions}) {
    const handleMicClick = async () => {
        if (!isRecording && !micUsed) {
            // Start recording
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                streamRef.current = stream;
                const recorder = new MediaRecorder(stream);

                recorder.ondataavailable = (e) => {
                    if (e.data.size > 0) setChunks((prev) => [...prev, e.data]);
                };

                recorder.onstart = () => {
                    setIsRecording(true);
                    setStatus("Recording… click again to stop");
                };

                recorder.onstop = () => {
                    setIsRecording(false);
                    setMicUsed(true);
                    setStatus("Recording saved ✅");
                    stream.getTracks().forEach((t) => t.stop());

                    const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
                    //Submiting the each answer:-
                    submitAnswer(questions[currentQ].question_id, blob, "1c773808-a6c9-440e-9dc8-0520e3290584", testDetails.test_id, selectedSkill.skill_id);

                    // Agar stop Next/Submit ke liye hua hai → action bhi chalao
                    if (pendingAction.current === "next") {
                        goToNext();
                    } else if (pendingAction.current === "submit") {
                        finalizeTest();
                    }
                    pendingAction.current = null;
                };

                setMediaRecorder(recorder);
                recorder.start();
            } catch (err) {
                console.error(err);
                setStatus("Mic permission denied ❌");
            }
        } else if (isRecording && !micUsed) {
            // Stop manually via mic second click
            pendingAction.current = null; // no navigation
            mediaRecorder.stop();
            // submitAnswer()
        }
    };

    return (
        <div className="mic-container">
            <button
                className="mic-button"
                onClick={handleMicClick}
                disabled={micUsed}
            >
                🎤
            </button>
            <div className="mic-status">{status}</div>
        </div>
    )
}