var registerNewUser = () => {
  var registerDetails = {};
  registerDetails.accountId = $("#r_accountId").val();
  registerDetails.password = $("#r_password").val().trim();
  var reenteredPwd = $("#r_r_password").val().trim();
  registerDetails.mailId = $("#r_mailId").val();
  const errSpan = $("#pwdError");
  if (
    !registerDetails.accountId ||
    !registerDetails.password ||
    !reenteredPwd ||
    !registerDetails.mailId
  ) {
    {
      showToast(
        "All fields are mandatory. Please fill out every field.",
        "warning"
      );
      return;
    }
  }
  if (registerDetails.password !== reenteredPwd) {
    errSpan.text("Passwords do not match! Please check.");
    errSpan.show();
    return;
  } else {
    errSpan.hide();
  }

  axios
    .post("/new/userSignup", registerDetails)
    .then((response) => {
      if (response.data.error) {
        // $("#r_status").html(response.data.msg);
        showToast(response.data.msg, "error");
      } else {
        resetFields();
        // $("#r_status").html("Signed up successflly, click on login to go...");
        showToast("Signed up successfully, click on login to go...", "success");
      }
    })
    .catch((err) => {
      console.log("error");
      console.log(err);
      // $("#r_status").html("Try with different Account id - user with same id already exists");
      showToast(
        "Try with a different Account ID — user with same ID already exists.",
        "error"
      );
    });
};

var resetFields = () => {
  $("#r_accountId").val("");
  $("#r_password").val("");
  $("#r_r_password").val("");
  $("#r_mailId").val("");
};

