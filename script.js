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

document.querySelector(".copy-btn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(btn.dataset.email);
    btn.textContent = "Copied!";
  } catch {
    btn.textContent = "Copy failed";
  }
  setTimeout(() => (btn.textContent = "Copy email"), 2000); 
});