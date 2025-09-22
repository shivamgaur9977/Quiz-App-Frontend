import axios from "axios";

let signUpUser = async (signupValues, setCurrUser) => {

    let payload = {
        first_name: signupValues.firstName,
        last_name: signupValues.lastName,
        email_id: signupValues.email,
        password: signupValues.password,
        userRole: signupValues.userType
    };

    try {
        const res = await axios.post('http://195.35.20.207:8090/register', payload,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer YOUR_TOKEN_HERE'
                }
            }
        );
        let allUsers = await axios.get("http://195.35.20.207:8090/get_user_details");
        allUsers = allUsers.data.users;
        let loggedInUser = allUsers.filter((user) => user.email_id == signupValues.email);

        //Set the current logged in or signup user:-
        setCurrUser(loggedInUser[0]);

        let currUser = JSON.stringify(loggedInUser[0]);
        localStorage.setItem("currUser", currUser);
        return res;
    } catch (err) { 
        console.log('Error:', err);
        let error = {status: err.status, message: err.response ? err.response.data.message : err.message};
        return error;
       
    };
};

export default signUpUser;