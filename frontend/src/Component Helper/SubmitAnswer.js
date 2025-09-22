import axios from "axios";

let submitAnswer = async (questionId, audioFile, user_id="1c773808-a6c9-440e-9dc8-0520e3290584", test_id, skill_id) => {
    const formData = new FormData();
    formData.append("user_id", user_id);
    formData.append("test_id", Number(test_id));
    formData.append("question_id", Number(questionId));
    formData.append("skill_id", Number(skill_id));
    formData.append("audio_file", audioFile, "recording.webm");

    try {
        let response = await axios.post(
            "http://195.35.20.207:8090/submit_question_response",
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" }
            }
        );
        console.log("Response from the each question: ", response.data.message);
        // setAdaptiveQuestions(response.data);
    } catch (error) {
        console.error("Upload error:", error);
    }
};

export default submitAnswer;