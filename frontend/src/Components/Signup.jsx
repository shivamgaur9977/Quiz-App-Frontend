import AnotherLoginWay from '../Component Helper/Signup Helper/Anotherway';
import Form from '../Component Helper/Signup Helper/Form';
import Heading from '../Component Helper/Signup Helper/Heading';
import '../CSS/Signup.css';

export default function Signup({ setCurrUser, loading, setLoading, setErrorMsg, errorMsg }) {
    return (
        <div className="signup-container">
            {/* Heading for Signup form */}
            <Heading heading="Sign Up" para="Create your account to get started" />
            {/* Signup Form*/}
            <Form setCurrUser={setCurrUser} loading={loading} setLoading={setLoading} setErrorMsg={setErrorMsg} errorMsg={errorMsg} />

            <AnotherLoginWay loginWay={"Already have an account? "} url="/login" anchorText={"Login"} />
        </div>
    )
}