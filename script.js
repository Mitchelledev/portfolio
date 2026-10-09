function toggleMenu(){
    const navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("open");
}
function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}
document.addEventListener('click', function(e){
    const nav = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.ham-burger');
    
    if(!nav.contains(e.target) && !hamburger.contains(e.target)){
        nav.classList.remove('open'); 
    }
});