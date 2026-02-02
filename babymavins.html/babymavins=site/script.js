// Smooth scroll
document.querySelectorAll('a[href^=\"#\"]').forEach(link=>{
  link.addEventListener('click',e=>{
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior:'smooth'
    });
  });
});
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 5000);

function calculateROI(){
  let amount = document.getElementById("amount").value;
  let rate = document.getElementById("rate").value;

  let profit = (amount * rate) / 100;
  let total = Number(amount) + profit;

  document.getElementById("result").innerHTML =
    "Monthly Return: ₦" + profit + "<br>Total: ₦" + total;
}
function register(){
  const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Registration successful!");
  window.location.href = "login.html";
}

function login(){
  const stored = JSON.parse(localStorage.getItem("user"));

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if(!stored || email !== stored.email || password !== stored.password){
    alert("Invalid login details");
    return;
  }

  localStorage.setItem("loggedIn", "true");
  window.location.href = "dashboard.html";
}

function logout(){
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

if(window.location.pathname.includes("dashboard")){
  if(localStorage.getItem("loggedIn") !== "true"){
    window.location.href = "login.html";
  } else {
    const user = JSON.parse(localStorage.getItem("user"));
    document.getElementById("memberName").innerText = user.name;
  }
}
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add("active");
    }
  });
})
;function toggleMode(){
  document.body.classList.toggle("dark");
}
// loader
window.onload = () => {
  document.getElementById("loader").style.display="none";
};
window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.display = "none";
  }
});

// // scroll reveal
// const reveals = document.querySelectorAll(".reveal");

// window.addEventListener("scroll", () => {
//   reveals.forEach(el=>{
//     const top = el.getBoundingClientRect().top;
//     if(top < window.innerHeight - 100){
//       el.classList.add("active");
//     }
//   });
// });

// dark mode
function toggleMode(){
  document.body.classList.toggle("dark");
}
function calculateROI(){

  const amount = document.getElementById("amount").value;
  const rate = document.getElementById("rate").value;

  if(amount === "" || rate === ""){
    alert("Please enter investment amount and ROI rate");
    return;
  }

  const profit = (amount * rate) / 100;
  const total = Number(amount) + profit;

  document.getElementById("result").innerHTML =
    "Monthly Profit: ₦" + profit.toLocaleString() +
    "<br>Total Value: ₦" + total.toLocaleString();
}

  







