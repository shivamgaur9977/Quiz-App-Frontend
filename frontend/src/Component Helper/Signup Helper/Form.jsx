import { useState } from "react";
import FormField from "./FormField";
import { useNavigate } from 'react-router-dom';
import validateField from "../ValidationHelper";
import signUpUser from "../SignupUser";
import ApiErrorMessage from "../CommonHelper/ApiErrorMessage";
import ProgressBar from "../CommonHelper/ProgressBar";
import Loader from "../CommonHelper/Loader";
import ErrorMessage from "../CommonHelper/ErrorMessage";

export default function Form({ setCurrUser, loading, setLoading, setErrorMsg, errorMsg }) {
    const navigate = useNavigate();
    const [apiError, setApiError] = useState("");
    const [signupValues, setSignupValues] = useState({
        firstName: "",
        lastName: "",
        profilePhoto: null,
        email: "",
        password: "",
        userType: ""
    });

    const [errors, setErrors] = useState({});
    const [isEmpty, setIsEmpty] = useState(false);


    // Field change handler
    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        const fieldValue = type === "file" ? files[0] : value;

        setSignupValues((prev) => ({
            ...prev,
            [name]: fieldValue,
        }));

        // Validate current field
        const errorMsg = validateField(name, fieldValue);
        setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    };

    // Form submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();

        let newErrors = {};
        Object.keys(signupValues).forEach((field) => {
            const value = signupValues[field];
            const errorMsg = validateField(field, value);
            if (errorMsg) newErrors[field] = errorMsg;
        });

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            setLoading(true); //Loading is true here
            let res = await signUpUser(signupValues, setCurrUser);
            if (res.status == 200) {
                alert("User registered successfully ✅");
                navigate("/quiz-details");
                setErrorMsg();
            } else {
                setErrorMsg(res.message);
            }
            setLoading(false);

            //Here hme API lagani hai signup vali
        }
    };

    return (
        <>
            <ProgressBar loading={loading} />
            {errorMsg &&
                <ErrorMessage message={errorMsg} />
            }
            <form onSubmit={handleSubmit} noValidate>
                <div className="first-last-name">
                    <FormField
                        label="First Name"
                        name="firstName"
                        value={signupValues.firstName}
                        onChange={handleChange}
                        error={errors.firstName}
                    />

                    <FormField
                        label="Last Name"
                        name="lastName"
                        value={signupValues.lastName}
                        onChange={handleChange}
                        error={errors.lastName}
                    />
                </div>

                <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={signupValues.email}
                    onChange={handleChange}
                    error={errors.email}
                />

                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={signupValues.password}
                    onChange={handleChange}
                    error={errors.password}
                />

                <div className="profile-role-div">
                    <FormField
                        label="Profile Photo"
                        name="profilePhoto"
                        type="file"
                        accept="image/*,.pdf,.doc,.docx"
                        onChange={handleChange}
                        error={errors.profilePhoto}
                    />

                    <FormField
                        isEmpty={isEmpty}
                        label="Who are you?"
                        name="userType"
                        type="select"
                        value={signupValues.userType}
                        onChange={handleChange}
                        error={errors.userType}
                        options={[
                            { value: "admin", label: "Admin" },
                            { value: "user", label: "User" },
                            { value: "organisation", label: "Organisation" }
                        ]}
                    />
                </div>
                <button type="submit" className="signup-btn">
                    Create Account
                </button>
            </form>
            <Loader loading={loading} />
        </>
    );
}
