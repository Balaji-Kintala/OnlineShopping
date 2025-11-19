var readUserCredentials = () => {
    var userCredentials = {};
    userCredentials.accountId = $("#userId").val();
    userCredentials.password = $("#accountPassword").val();
    var rememberCheck = $("#rememberCheck").is(":checked");
    if ( rememberCheck ) {
        localStorage.setItem("userCredentials", JSON.stringify(userCredentials) );
    } else {
        localStorage.removeItem("userCredentials");
    }
    // axios.get('/userdetails/validate', {params: userCredentials}).then((response) => {

    axios.post('/userdetails/validate', userCredentials).then((response) => {
        if (response.data.msg == 'Success') { // load product details poage
            $("#errBlock_login").empty();
            loginModal.hide(); //bootstrap method to hide the popup
            sessionStorage.setItem("user_access_token", response.data.token);
            loadSelectedPage('productsPage');
            showAccountIdInHeader(userCredentials.accountId);
            //hide the popup.
            $("#logoutBtnContainer").show();
            $("#loginBtnContainer").hide();
        } else { // show invalid credentials msg
            // $("#errBlock_login").html("Error while login - Invalid Credentials");
            showToast(
        // "Invalid login credentials. Please try again."as`   1q25fhnjk,l.`,
        "error"
      );
        }
    }).catch((error) => {
        console.log("Error")
        console.log(error);
    })
    console.log(userCredentials )
}
