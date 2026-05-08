// Target date: Aug 6, 2026 00:00:00 PDT (GMT-0700)
// This is the universal arrival time.
const targetDate = new Date("August 6, 2026 00:00:00 GMT-0700").getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Output the result in the elements, padded with '0'
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    // If the countdown is over
    if (distance < 0) {
        clearInterval(interval);
        // We replace the countdown section with a celebratory message
        document.getElementById("countdown").outerHTML = "<h1 class='release-header' style='font-size: 4rem; color: #ffcc00;'>GCP THE ALBUM IS OUT NOW</h1>";
        document.querySelector('.release-header').style.display = 'none'; // Hide the original smaller header
    }
};

// Update every second
const interval = setInterval(updateCountdown, 1000);

// Run immediately on load
updateCountdown();