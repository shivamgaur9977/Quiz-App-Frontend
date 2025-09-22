import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Signup from './Components/Signup'
import Login from './Components/Login';
import QuizDetails from './Components/QuizDetails';
import Domain from './Components/Domain';
import Skill from './Components/Skill';
import Disclaimer from './Components/Disclaimer';
import Test from './Components/Test';
import SubmitTest from './Components/SubmitTest';
import Home from './Components/Home';
import ErrorMessage from './Component Helper/CommonHelper/ErrorMessage';

function App() {
  const [loading, setLoading] = useState(false);
  let [currUser, setCurrUser] = useState();
  let [selectedDomain, setSelectedDomain] = useState();
  let [selectedSkill, setSelectedSkill] = useState();
  const [questions, setQuestions] = useState([]);
  const [testDetails, setTestDetails] = useState([]);
  const [testScore, setTestScore] = useState([]);
  let [errorMsg, setErrorMsg] = useState();

  useEffect(() =>{
    if(selectedDomain && selectedSkill) {
      setErrorMsg("");
    }
  }, [selectedDomain, selectedSkill, errorMsg]);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/home' element={<Home currUser={currUser} />} />
          <Route path="/signup" element={<Signup loading={loading} setLoading={setLoading} setCurrUser={setCurrUser} setErrorMsg={setErrorMsg} errorMsg={errorMsg} />} />
          <Route path='/login' element={<Login setCurrUser={setCurrUser} loading={loading} setLoading={setLoading} setErrorMsg={setErrorMsg} errorMsg={errorMsg} />} />
          <Route path="/quiz-details" element={<QuizDetails currUser={currUser} />} />
          <Route path="/select-domain" element={<Domain selectedDomain={selectedDomain} setSelectedDomain={setSelectedDomain} setLoading={setLoading} loading={loading} setErrorMsg={setErrorMsg} errorMsg={errorMsg} />} />
          <Route path='/select-skill' element={<Skill selectedDomain={selectedDomain} selectedSkill={selectedSkill} setSelectedSkill={setSelectedSkill} setLoading={setLoading} loading={loading} setErrorMsg={setErrorMsg} errorMsg={errorMsg} />} />
          <Route path='/disclaimer' element={<Disclaimer selectedDomain={selectedDomain} selectedSkill={selectedSkill} setQuestions={setQuestions} setTestDetails={setTestDetails} errorMsg={errorMsg} setErrorMsg={setErrorMsg} setLoading={setLoading} loading={loading} />} />
          <Route path='/test' element={<Test testDetails={testDetails} selectedSkill={selectedSkill} questions={questions} setQuestions={setQuestions} setTestScore={setTestScore} loading={loading} setLoading={setLoading} errorMsg={errorMsg} setErrorMsg={setErrorMsg} />} />
          <Route path='/submit-test' element={<SubmitTest testScore={testScore} />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
