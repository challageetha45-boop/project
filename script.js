// Typing Effect
const text = "Aspiring Web Developer 💻";
let i = 0;
function type(){
if(i < text.length){
document.querySelector(".typing").innerHTML += text.charAt(i);
i++;
setTimeout(type,100);
}
}
type();

// Dark Mode
document.getElementById("modeToggle").onclick = function(){
document.body.classList.toggle("dark");
};

// Scroll Reveal
const sections = document.querySelectorAll(".section");
window.addEventListener("scroll",()=>{
sections.forEach(sec=>{
if(sec.getBoundingClientRect().top < window.innerHeight - 100){
sec.classList.add("show");
}
});
});

// Skill Animation
const skills = document.querySelectorAll(".skill-fill");
window.addEventListener("scroll",()=>{
skills.forEach(skill=>{
if(skill.getBoundingClientRect().top < window.innerHeight){
skill.style.width = skill.getAttribute("data-width");
}
});
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit",function(e){
e.preventDefault();
alert("Message Sent Successfully!");
});