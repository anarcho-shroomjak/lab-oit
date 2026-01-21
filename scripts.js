document.getElementById("down").addEventListener("click", () => {
    nextElement = document.getElementById("startBlock")
    nextElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
})

// Get the button:
let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 30 || document.documentElement.scrollTop > 30) {
    mybutton.style.visibility = "visible";
    mybutton.style.opacity = "1"
  } else {
    mybutton.style.opacity = "0"
    mybutton.style.visibility = "hidden";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTo({top: 0, behavior: 'smooth'}); // For Chrome, Firefox, IE and Opera
}

document.querySelectorAll('.form-link').forEach(element => {
  element.addEventListener('click', () => {
    location.href = './form.html'
  })
});