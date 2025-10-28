// navbar
const text = "MyPortfolio";
const typingElement = document.querySelector(".typing-text");
let index = 0;

function typeEffect() {
  typingElement.textContent = text.slice(0, index++);

  if (index <= text.length) {
    setTimeout(typeEffect, 200); 
  } else {
    setTimeout(() => {
      typingElement.textContent = ""; 
      index = 0;
      typeEffect(); 
    }, 1500); 
  }
}

typeEffect();

// main.js
document.addEventListener("DOMContentLoaded", function () {
  const text = "Abdul Aziz";
  const typingElement = document.querySelector(".typing-name");
  let index = 0;
  let isDeleting = false;
  let speed = 150; 

  function typeEffect() {
    if (!isDeleting) {
      
      typingElement.textContent = text.substring(0, index + 1);
      index++;

      if (index === text.length) {
        
        isDeleting = true;
        speed = 1000; 
      } else {
        speed = 150;
      }
    } else {
      
      typingElement.textContent = text.substring(0, index - 1);
      index--;

      if (index === 0) {
        
        isDeleting = false;
        speed = 500; 
      } else {
        speed = 100;
      }
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
});

