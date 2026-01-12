import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const modal = document.getElementById("authModal");
const dashboard = document.getElementById("dashboard");
const locked = document.getElementById("locked");

document.getElementById("openLogin").onclick = () => modal.classList.remove("hidden");

document.getElementById("loginBtn").onclick = async () => {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  try{
    await signInWithEmailAndPassword(auth,email,pass);
  }catch{
    await createUserWithEmailAndPassword(auth,email,pass);
  }
  modal.classList.add("hidden");
};

onAuthStateChanged(auth,user=>{
  if(user){
    locked.style.display="none";
    dashboard.classList.remove("hidden");
    dashboard.innerHTML = "<p>Welcome to your course dashboard</p>";
  }
});

gsap.to("#loader",{opacity:0,duration:1,onComplete:()=>document.getElementById("loader").remove()});
