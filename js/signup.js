// DOM
var signupName = document.getElementById("signupName");
var signupEmail = document.getElementById("signupEmail");
var signupPassword = document.getElementById("signupPassword");
var signupButton = document.getElementById("signupButton");

var users = [];
// قراءة المستخدمين المسجلين سابقًا
if (localStorage.getItem("DataOfUsers")) {
  users = JSON.parse(localStorage.getItem("DataOfUsers"));
}

var regex = {
  signupName: /^[a-zA-Z\s]{3,20}$/,
  signupEmail: /^[\w]{5,20}@(gmail|yahoo|outlook)\.(com|net|org)$/,
  signupPassword: /^[A-Z].{7,19}$/,
};

function createUser() {
  if (regexSignup(signupName) & regexSignup(signupEmail) & regexSignup(signupPassword)) {
    // التحقق من وجود الإيميل مسبقًا
    if (users.some(u => u.u_email === signupEmail.value)) {
      signupEmail.classList.remove("is-valid");
      signupEmail.classList.add("is-invalid");
      signupEmail.nextElementSibling.textContent = "This email is used before";
      signupEmail.nextElementSibling.classList.remove("d-none");
      return;
    }

    var user = {
      u_name: signupName.value,
      u_email: signupEmail.value,
      u_password: signupPassword.value
    };

    users.push(user);
    localStorage.setItem("DataOfUsers", JSON.stringify(users));
    clearSignup();

    // الرجوع لصفحة تسجيل الدخول
    window.location.href = "../index.html";
  }
}

function clearSignup() {
  signupName.value = "";
  signupEmail.value = "";
  signupPassword.value = "";
}

function regexSignup(input) {
  if (regex[input.id].test(input.value)) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    input.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    input.nextElementSibling.classList.remove("d-none");
    return false;
  }
}
