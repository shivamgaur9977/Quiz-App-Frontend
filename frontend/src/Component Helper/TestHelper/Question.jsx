export default function Question({currentQ, questions}) {
    return (
        <div className="question-container">
            <div className="question-number">{currentQ + 1}</div>
            <br/>
            {/* <h2 className="question-title">Technical Interview Question</h2> */}
            <div className="question-text">{questions[currentQ].question_text}</div>
        </div>
    )
}