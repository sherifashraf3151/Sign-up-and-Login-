// DOM
var hello = document.getElementById("hello");

// قراءة المستخدم الحالي
var currentUserEmail = localStorage.getItem("currentUser");

// قراءة كل المستخدمين
var allUsers = [];
if (localStorage.getItem("DataOfUsers")) {
  allUsers = JSON.parse(localStorage.getItem("DataOfUsers"));
}

// اظهار اسم المستخدم
if (currentUserEmail && allUsers.length > 0) {
  var user = allUsers.find(u => u.u_email === currentUserEmail);
  if (user) {
    hello.textContent = "Hello " + user.u_name + " 👋";
  }
}

// logout
function logoutUser() {
  var currentUser = localStorage.getItem("currentUser");
  if (!currentUser) return;

  var onlineUsers = [];
  if (localStorage.getItem("onlineUsers")) {
    onlineUsers = JSON.parse(localStorage.getItem("onlineUsers"));
  }

  // حذف المستخدم الحالي
  onlineUsers = onlineUsers.filter(email => email !== currentUser);

  // تحديث localStorage
  localStorage.setItem("onlineUsers", JSON.stringify(onlineUsers));
  localStorage.removeItem("currentUser");

  // العودة لصفحة login
  window.location.href = "../index.html";
}
