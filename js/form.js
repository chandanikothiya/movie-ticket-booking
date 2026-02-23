const handleSignin = () => {
    document.getElementById("signup-form").style = "display:none";
    document.getElementById("signin-form").style = "display:block";
    document.getElementById("signin-btn").classList.add("btn-secondary");
    document.getElementById("signup-btn").classList.remove("btn-secondary");
}

const handleSignup = () => {
    document.getElementById("signin-form").style = "display:none";
    document.getElementById("signup-form").style = "display:block";
    document.getElementById("signup-btn").classList.add("btn-secondary");
    document.getElementById("signin-btn").classList.remove("btn-secondary");
}

const handleFormdisplay = () => {
    document.getElementById("sign-form").style = "display:block";
    document.getElementById("main").style = "filter:blur(1px);";
}

const handldeClose = () => {
    document.getElementById("sign-form").style = "display:none";
    document.getElementById("main").style = "filter:blur(0);";
}

const signin = document.getElementById("signin-btn");
signin.addEventListener("click", handleSignin);

const signup = document.getElementById("signup-btn");
signup.addEventListener("click", handleSignup);

const form = document.getElementById("form-link");
form.addEventListener("click", handleFormdisplay);

const close = document.getElementById("close-icone");
close.addEventListener("click", handldeClose);


// signupform submit
const handleSignupSubmit = async () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const pass = document.getElementById("pass").value;
    const cpass = document.getElementById("cpass").value;
    const mno = document.getElementById("mno").value;
    const gender = document.getElementById("gender").value;
    const passrgx = /^(?=.{8,})(?=.*\d).*$/;
    const formerr = false;
    // console.log(name,email,pass,cpass,mno,gender);

    if (name === "" || !isNaN(name)) {
        document.getElementById("nerr").innerHTML = "Pls Enter Validate Name";
        formerr = true;
    } else {
        document.getElementById("nerr").innerHTML = "";
    }

    if (email === "") {
        document.getElementById("emailerr").innerHTML = "Pls Enter Validate email";
        formerr = true;
    } else {
        document.getElementById("emailerr").innerHTML = "";
    }

    if (pass === "" || !passrgx.test(pass)) {
        document.getElementById("passerr").innerHTML = "Pls Enter Validate password";
        formerr = true;
    } else {
        document.getElementById("passerr").innerHTML = "";
    }

    if (cpass === "" || cpass !== pass) {
        document.getElementById("cpasserr").innerHTML = "Pls Enter same password";
        formerr = true;
    } else {
        document.getElementById("cpasserr").innerHTML = "";
    }

    if (mno === "" || isNaN(mno)) {
        document.getElementById("mnoerr").innerHTML = "Pls Enter Validate mobile no";
        formerr = true;
    } else {
        document.getElementById("mnoerr").innerHTML = "";
    }

    if (gender === "0") {
        document.getElementById("gendererr").innerHTML = "Pls Select Gender";
        formerr = true;
    } else {
        document.getElementById("gendererr").innerHTML = "";
    }

    if (!formerr) {
        const userobj = {
            name,
            email,
            password: pass,
            mobileno: mno,
            gender
        }

        try {
            const response = await fetch("http://localhost:3000/user", {
                method: "POST",
                body: JSON.stringify(userobj),
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const data = await response.json();
            alert("Signup Complete");
        } catch (error) {
            console.log(error);
        }
    }
}

const signupsubmit = document.getElementById("signup-form");
signupsubmit.addEventListener("submit", handleSignupSubmit)

//signinform submit
const handleSigninSubmit = async () => {
    const email = document.getElementById("emailid").value;
    const pass = document.getElementById("password").value;
    let formerr = false;

    const response = await fetch("http://localhost:3000/user");
    const data = await response.json();
    // console.log(data.email,data.password);

    const user = data.find((v) => v.email === email);
    console.log(user);

    if (!user) {
        document.getElementById("emailerr").innerHTML = "Email Not Found";
        formerr = true;
    } else {
        document.getElementById("emailerr").innerHTML = "";
    }

    if (pass !== user.password) {
        document.getElementById("passworderr").innerHTML = "Incoorect password";
        formerr = true;
    } else {
        document.getElementById("passworderr").innerHTML = "";
    }

    if (!formerr) {
        localStorage.setItem("login", JSON.stringify(true));
        window.location.reload();
        localStorage.setItem("user_id", user.id);

    }

}

const signinsubmit = document.getElementById("signin-form");
signinsubmit.addEventListener("submit", handleSigninSubmit);