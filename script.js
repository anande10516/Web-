const themeBtn=document.getElementById('themeBtn');

themeBtn.addEventListener('click',()=>{
document.body.classList.toggle('dark-mode');
themeBtn.textContent=document.body.classList.contains('dark-mode')
?'Light Mode':'Dark Mode';
});

const contactForm=document.getElementById('contactForm');
const formMessage=document.getElementById('formMessage');

contactForm.addEventListener('submit',(e)=>{
e.preventDefault();
formMessage.textContent='Thank you! Your message has been received.';
contactForm.reset();
});