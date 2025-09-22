import { useState } from "react";
import FormField from "../Component Helper/Signup Helper/FormField";
import validateField from "../Component Helper/ValidationHelper";
import Heading from "../Component Helper/Signup Helper/Heading";
import { useNavigate } from 'react-router-dom';
import AnotherLoginWay from "../Component Helper/Signup Helper/Anotherway";
import loginUser from "../Component Helper/LoginUser";
import Loader from "../Component Helper/CommonHelper/Loader";
import '../CSS/Loader.css';
import ProgressBar from "../Component Helper/CommonHelper/ProgressBar";
import ErrorMessage from "../Component Helper/CommonHelper/ErrorMessage";

export default function Login({ setCurrUser, loading, setLoading,setErrorMsg, errorMsg }) {
    const navigate = useNavigate();
    let [loginValues, setLoginValues] = useState({ email: "", password: "" });
    let [errors, setErrors] = useState({});

    // Field change handler
    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        const fieldValue = type === "file" ? files[0] : value;

        setLoginValues((prev) => ({
            ...prev,
            [name]: fieldValue,
        }));
    };


    // Form submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        //Make call to login API
        let res = await loginUser(loginValues, setCurrUser, setLoading);
        if (res.status == 200) {
            setErrorMsg();
            navigate("/select-domain");
        }else {
            setErrorMsg(res.message);
        }
    };

    return (
        <div className="signup-container">
            {/* Error Message if exist */}
            {errorMsg && <ErrorMessage message={errorMsg}/>}
            {/* top progress bar */}
            <ProgressBar loading={loading} />
            {/* Heading for Signup form */}
            <Heading heading="Login" para="Login and get started" />

            <form onSubmit={handleSubmit}>
                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={loginValues.email}
                    onChange={handleChange}
                    error={errors.email}
                />

                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={loginValues.password}
                    onChange={handleChange}
                    error={errors.password}
                />
                <button type="submit" className="signup-btn">
                    {loading ? "Loading..." : "Login"}
                </button>
            </form>
            <AnotherLoginWay loginWay={"Don't Have an Account ? "} url="/signup" anchorText={"Sign Up"} />
            {/* <Loader loading={loading} /> */}
        </div>
    )
}