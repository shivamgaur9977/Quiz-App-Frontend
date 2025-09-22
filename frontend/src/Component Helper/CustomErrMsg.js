function customErrMsg(message) {
    if (message == "Cannot read properties of undefined (reading 'domain_id')") {
        return message = "You have not selected the domain";
    }
     if(message == "Network Error") {
        return message = "You Lost Internet Connection Please reconnect";
    }
}

export default customErrMsg;