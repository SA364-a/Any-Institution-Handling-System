<<<<<<< HEAD
const role =
localStorage.getItem("role");

if (role !== "admin") {

const restrictedPages = [

"employees.html",
"attendance.html",
"payments.html",
"notifications.html",
"tasks.html",
"payment-settings.html"

];

if (
restrictedPages.some(
page =>
window.location.href.includes(page)
)
) {

alert("Access Denied");

window.location.href =
"employee-dashboard.html";

}

}
=======
const role =
localStorage.getItem("role");

if (role !== "admin") {

const restrictedPages = [

"employees.html",
"attendance.html",
"payments.html",
"notifications.html",
"tasks.html",
"payment-settings.html"

];

if (
restrictedPages.some(
page =>
window.location.href.includes(page)
)
) {

alert("Access Denied");

window.location.href =
"employee-dashboard.html";

}

}
>>>>>>> 23127b0e652a69d8715934675432e7a24291b259
