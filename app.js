let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("#loginForm");
form.addEventListener("submit", function (dets) {
    dets.preventDefault();
    document.querySelector("#emailError").style.display = ""
    document.querySelector("#passwordError").style.display = ""
    const emailRegix = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegix = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};:'",.<>\/?\\|`~]).{8,}$/;
    let emailans = emailRegix.test(email.value)
    let passwordans = passwordRegix.test(password.value)
 let isvalid = true
    if (!emailans) {
        document.querySelector("#emailError").innerHTML = "You enter a valid email"
        document.querySelector("#emailError").style.display = "initial"
    }
    if (!passwordans) {
        document.querySelector("#passwordError").innerHTML = "You enter a valid password"
        document.querySelector("#passwordError").style.display = "initial"
    }
 if(isvalid){
    document.querySelector("#error-msg").innerHTML = "Login Succesful"
 }
})