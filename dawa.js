
/* ==========================================================
   Dawa Medium Clinic
   script.js
   Pure JavaScript
========================================================== */

"use strict";

/* ==========================================================
   ELEMENTS
========================================================== */

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

const themeBtn = document.getElementById("theme-toggle");

const topBtn = document.getElementById("topBtn");

const navLinks = document.querySelectorAll(".navbar a");

const sections = document.querySelectorAll("section");

const languageSelect = document.getElementById("language");

/* ==========================================================
   MOBILE MENU
========================================================== */

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

});

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});

/* ==========================================================
   DARK / LIGHT MODE
========================================================== */

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if(document.body.classList.contains("dark")){

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("theme","dark");

    }

    else{

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("theme","light");

    }

});

/* Load Saved Theme */

window.addEventListener("load",()=>{

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme==="dark"){

        document.body.classList.add("dark");

        const icon = themeBtn.querySelector("i");

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

});

/* ==========================================================
   SCROLL TO TOP
========================================================== */

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topBtn.style.display="flex";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});

/* ==========================================================
   SCROLL ANIMATION
========================================================== */

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

document.querySelectorAll(

".about-box,.service-card,.doctor-card,.testimonial-card,.contact-info,.contact-form"

).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

/* ==========================================================
   LANGUAGE PLACEHOLDER
========================================================== */

languageSelect.addEventListener("change",()=>{

    const lang=languageSelect.value;

    if(lang==="English"){

        alert("English selected.");

    }

    else if(lang==="አማርኛ"){

        alert("የአማርኛ ቋንቋ በወደፊት ይጨመራል።");

    }

    else{

alert("Afaan Oromo yeroo dhiyootti ni dabalama.");

    }

});

/* ==========================================================
   CONTACT FORM
========================================================== */

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("Thank you! Your appointment request has been received.");

    form.reset();

});

}

/* ==========================================================
   SMOOTH SCROLL FOR LINKS
========================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

/* ==========================================================
   HEADER SHADOW
========================================================== */

const header=document.querySelector(".header");

window.addEventListener("scroll",()=>{

if(window.scrollY>30){

header.style.boxShadow="0 8px 20px rgba(0,0,0,.12)";

}

else{

header.style.boxShadow="0 2px 10px rgba(0,0,0,.05)";

}

});
const translations = {

  English: {
    title: "Your Health, Our Commitment.",
    text: "At Dawa Medium Clinic, we provide compassionate, affordable, and high-quality healthcare."
  },

  "አማርኛ": {
    title: "ጤናዎ የእኛ ቁርጠኝነት ነው።",
    text: "በዳዋ ሚዲየም ክሊኒክ ጥራት ያለው እና ተመጣጣኝ የጤና አገልግሎት እንሰጣለን።"
  },

  "Afaan Oromo": {
    title: "Fayyaan Kee Waadaa Keenya.",
    text: "Kiliniika Dawa Medium keessatti tajaajila fayyaa qulqulluu fi amanamaa ni kennina."
  }

};

languageSelect.addEventListener("change", () => {

  const lang = languageSelect.value;

  document.getElementById("hero-title").textContent =
      translations[lang].title;

  document.getElementById("hero-text").textContent =
      translations[lang].text;

});

/* ==========================================================
   PRELOADER SUPPORT (Optional)
========================================================== */

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});

/* ==========================================================
   CONSOLE MESSAGE
========================================================== */

console.log("%cDawa Medium Clinic Website Ready ✓",
"color:#0d6efd;font-size:16px;font-weight:bold;");
