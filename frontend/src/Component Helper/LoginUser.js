import axios from "axios";

let loginUser = async (loginValues, setCurrUser, setLoading) => {
    try {
        let res = await axios.post("http://195.35.20.207:8090/login",
            { email_id: loginValues.email, password: loginValues.password },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer YOUR_TOKEN_HERE'
                }
            }
        );
        let currUser = JSON.stringify(res.data);
        localStorage.setItem("currUser", currUser);

        //If request is sucess then set curr logged in user
        alert("User Logged In successfully ✅");
        let response = await axios.get("http://195.35.20.207:8090/get_user_details");
        let allUsers = response.data.users;
        let loggedInUser = allUsers.filter((user) => user.email_id == loginValues.email);
        setCurrUser(loggedInUser[0]);
        return res;
    }
    catch (err) {
        let error = { status: err.status, message: err.response ? err.response.data.message : err.message }
        return error;
    } finally {
        setLoading(false);
    }
}

export default loginUser;