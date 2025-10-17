// DOM
var loginEmail = document.getElementById("loginEmail");
var loginPassword = document.getElementById("loginPassword");
var loginButton = document.getElementById("loginButton");

var users = [];
var onlineUsers = [];

// قراءة المستخدمين المسجلين
if (localStorage.getItem("DataOfUsers")) {
  users = JSON.parse(localStorage.getItem("DataOfUsers"));
}

// قراءة المستخدمين المتصلين حاليًا
if (localStorage.getItem("onlineUsers")) {
  onlineUsers = JSON.parse(localStorage.getItem("onlineUsers"));
}

function loginUser() {
  if (loginEmail.value == "" || loginPassword.value == "") {
    loginEmail.classList.add("is-invalid");
    loginPassword.classList.add("is-invalid");
    return;
  }

  var userFound = users.some(user => user.u_email === loginEmail.value && user.u_password === loginPassword.value);

  if (userFound) {
    // إضافة المستخدم للقائمة إذا مش موجود
    if (!onlineUsers.includes(loginEmail.value)) {
      onlineUsers.push(loginEmail.value);
      localStorage.setItem("onlineUsers", JSON.stringify(onlineUsers));
    }

    // تخزين المستخدم الحالي
    localStorage.setItem("currentUser", loginEmail.value);

    clearLogin();
    window.location.href = "pages/home.html";
  } else {
    loginEmail.classList.add("is-invalid");
    loginPassword.classList.add("is-invalid");
  }
}

function clearLogin() {
  loginEmail.value = "";
  loginPassword.value = "";
}
