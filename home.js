// Set the date we're counting down to (Using ISO format for best browser compatibility)
const countDownDate = new Date("2027-03-06T15:00:00").getTime();

// Update the count down every 1 second
const timerInterval = setInterval(function() {

  // Get today's date and time
  const now = new Date().getTime();

  // Find the distance between now and the count down date
  const distance = countDownDate - now;

  // Time calculations for days, hours, minutes and seconds
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Output the result in the elements with the corresponding IDs
  document.getElementById("days").innerText = String(days).padStart(2, '0');
  document.getElementById("hours").innerText = String(hours).padStart(2, '0');
  document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
  document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');

  // If the count down is over, write some text 
  if (distance < 0) {
    clearInterval(timerInterval);
    document.getElementById("timer").innerHTML = "<h3 style='font-family: Cinzel, serif; color: white;'>We are married!</h3>";
  }
}, 1000);

// --- SMART NAVBAR (HIDE ON SCROLL DOWN, SHOW ON SCROLL UP) ---
let lastScrollY = window.scrollY;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    // 1. If we are near the top of the page, always show the navbar
    if (currentScrollY < 50) {
        navbar.classList.remove('nav-hidden');
    } 
    // 2. If we are scrolling DOWN (and past 100px), hide the navbar
    else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.classList.add('nav-hidden');
    } 
    // 3. If we are scrolling UP, show the navbar
    else if (currentScrollY < lastScrollY) {
        navbar.classList.remove('nav-hidden');
    }

    // Update the last scroll position for the next check
    lastScrollY = currentScrollY;
});

// --- CUSTOM SLOW SMOOTH SCROLL ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return; // Ignore if the link is just "#"
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const startPosition = window.scrollY;
            // Get target position and subtract 80px to account for the fixed navbar
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 80; 
            const distance = targetPosition - startPosition;
            
            // THIS IS THE SPEED: 1200 milliseconds = 1.2 seconds. 
            // Increase this number (e.g., 1500 or 2000) to make it slower.
            const duration = 1800; 
            
            let start = null;

            // The animation loop
            window.requestAnimationFrame(function step(timestamp) {
                if (!start) start = timestamp;
                const progress = timestamp - start;
                
                // Ease-in-out calculation for a premium, gentle glide
                const ease = progress / duration < 0.5 
                    ? 2 * Math.pow(progress / duration, 2) 
                    : 1 - Math.pow(-2 * (progress / duration) + 2, 2) / 2;
                
                window.scrollTo(0, startPosition + distance * ease);
                
                if (progress < duration) {
                    window.requestAnimationFrame(step);
                }
            });
        }
    });
});
