console.log("peanut rules")

let btn = document.getElementById("pswdBtn");

btn.addEventListener("click", () => {
    checkPswd();
})

function checkPswd() {
        var confirmPassword = "admin";
        var password = document.getElementById("pswd").value;
        if (password == confirmPassword) {
             alert("you've done it again.");
        }
        else{
            alert("incorrect password");
        }
    }