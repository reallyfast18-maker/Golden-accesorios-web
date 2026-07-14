/* ===========================
   GOLDEN ACCESORIOS
   script.js
=========================== */

// LOADER

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 600);

    }, 1200);

});

// MENÚ RESPONSIVE

const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

});

// CERRAR MENÚ AL DAR CLIC

document.querySelectorAll("#menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});

// CAMBIAR COLOR DEL MENÚ AL BAJAR

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){

        navbar.style.background = "#111";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.4)";

    }else{

        navbar.style.background = "rgba(0,0,0,.4)";
        navbar.style.boxShadow = "none";

    }

});

// ANIMACIONES

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("mostrar");

}

});

},{
threshold:.2
});

sections.forEach(section=>{

section.classList.add("oculto");

observer.observe(section);

});

// BOTÓN DE WHATSAPP

const whatsapp = document.createElement("a");

whatsapp.href = "https://wa.me/";

whatsapp.target = "_blank";

whatsapp.className = "whatsapp";

whatsapp.innerHTML = "💬";

document.body.appendChild(whatsapp);

// EFECTO SUAVE EN BOTONES

document.querySelectorAll(".btn,.btn2").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="translateY(-5px)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="translateY(0)";

});

});

// MENSAJE EN CONSOLA

console.log("Golden Accesorios - Página cargada correctamente.");