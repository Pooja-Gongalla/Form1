const username = document.getElementById("username");
const password = document.getElementById("pswd");
const email = document.getElementById("emailId");
const subbtn = document.getElementById("submitBtn");

let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateForm() {
    const isusername = username.value.trim() !== "";
    const ispassword = password.value.trim().length >= 6;
    const isemail = emailpattern.test(email.value.trim());
    subbtn.disabled = !(isusername && ispassword && isemail);

}
username.addEventListener("input", validateForm);
password.addEventListener("input", validateForm);
email.addEventListener("input", validateForm);



form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("The form submitted successfully");
});









// document.getElementById("myForm").addEventListener("submit", function (event) {
//     event.preventDefault(); ""
//     let username = document.getElementById("username").value.trim();
//     let password = document.getElementById("pswd").value.trim();
//     let email = document.getElementById("emailId").value.trim();
//     const submitBtn = document.getElementById("submitBtn");


//     if (username === "") {
//         alert("Name is required");
//         return;
//     }
//     let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailpattern.test(email)) {
//         alert("please enter the valid email id");
//         return;
//     }
//     if (password.length < 6) {
//         alert("please enter valid password");
//         return;
//     }
//     submitBtn.disabled = !(isUsernameValid && isEmailValid && isPasswordValid);
//     alert("Form submitted successfully!");
// });
