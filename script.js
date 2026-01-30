// 🔹 SIGNUP FUNCTION
function signup() {
    const employee = {
        name: document.getElementById("name").value,
        dept: document.getElementById("dept").value,
        empid: document.getElementById("empid").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    localStorage.setItem("employee", JSON.stringify(employee));
    alert("Registration Successful! Please login.");
    window.location.href = "index.html";
}

// 🔹 LOGIN FUNCTION
function login() {
    const enteredUser = document.getElementById("loginUser").value;
    const enteredPass = document.getElementById("loginPass").value;

    const storedData = JSON.parse(localStorage.getItem("employee"));

    if (storedData && enteredUser === storedData.username && enteredPass === storedData.password) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Username or Password");
    }
}

// 🔹 SHOW DASHBOARD DETAILS
if (window.location.pathname.includes("dashboard.html")) {
    const storedData = JSON.parse(localStorage.getItem("employee"));
    const isLoggedIn = localStorage.getItem("loggedIn");

    if (!isLoggedIn) {
        window.location.href = "index.html";
    } else {
        document.getElementById("dname").innerText = storedData.name;
        document.getElementById("ddept").innerText = storedData.dept;
        document.getElementById("dempid").innerText = storedData.empid;
    }
}

// 🔹 LOGOUT FUNCTION
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}
