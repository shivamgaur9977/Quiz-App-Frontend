export default function validateField (name, value) {
    switch (name) {
        case "firstName":
        case "lastName":
            if (!value || !value.trim()) return `${name} is required`;
            break;

        case "email":
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!value) return "Email is required";
            if (!emailRegex.test(value)) return "Invalid email format";
            break;

        case "password":
            const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{6,}$/;
            if (!value) return "Password is required";
            if (!passwordRegex.test(value))
                return "Password must have 1 capital letter and 1 special character";
            break;

        case "userType":
            if (!value) return "Please select a role";
            break;

        case "profilePhoto":
            if (!value) return "Please select a file";
            break;

        default:
            return "";
    }
    return "";
};