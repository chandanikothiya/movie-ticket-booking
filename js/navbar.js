
const handleSignoutDisplay = () => {
    console.log(JSON.parse(localStorage.getItem("login")));

    if (JSON.parse(localStorage.getItem("login")) === true ) {
        document.getElementById("sobtn").style = "display:block";
        if(document.getElementById("mbbtn")) {
            document.getElementById("mbbtn").style = "display:block";
        }
        document.getElementById("form-link").style = "display:none";
    } else {
        document.getElementById("form-link").style = "display:block";
        document.getElementById("mbbtn").style = "display:none";
        document.getElementById("sobtn").style = "display:none";
    }
}

window.addEventListener("load", handleSignoutDisplay);


const handleSignoutCilck = () => {
    localStorage.setItem("login", JSON.stringify(false));
    window.location.reload();
    window.location = "index.html";
}

const signoutcilck = document.getElementById("sobtn");
signoutcilck.addEventListener("click", handleSignoutCilck)