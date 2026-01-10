// Set initial count
let count = 0;

// Select the value display and all buttons
const value = document.querySelector("#value");
const btns = document.querySelectorAll(".btn");

btns.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    const styles = e.currentTarget.classList;
    
    // Logic to change the count
    if (styles.contains("decrease")) {
      count--;
    } else if (styles.contains("increase")) {
      count++;
    } else {
      count = 0;
    }

    // Logic to change the color based on the number
    if (count > 0) {
      value.style.color = "#2ed573"; // Changes to Green when count is positive
    } else if (count < 0) {
      value.style.color = "#ff4757"; // Changes to Red when count is negative
    } else {
      value.style.color = "#2c3e50"; // Changes back to Dark Grey at zero
    }

    value.textContent = count;
  });
});
