
document.getElementById("btn").addEventListener("click", function () {
  document.getElementById("text").innerText = "Button click pannita 🔥";
});document.getElementById("btn").addEventListener("click", function () {
  document.body.style.backgroundColor = "lightblue";
  document.getElementById("text").innerText = "Button click pannita 🔥";
});let count = 0;

document.getElementById("btn1").addEventListener("click", function() {
  count++; // click increase
  document.getElementById("text").innerText = "Button click pannita 🔥";
  document.getElementById("counter").innerText = "Click count: " + count;
  document.body.style.backgroundColor = "lightblue";
});

document.getElementById("btn2").addEventListener("click", function() {
  count = 0; // reset count
  document.getElementById("text").innerText = "Vanakkam!";
  document.getElementById("counter").innerText = "Click count: " + count;
  document.body.style.backgroundColor = "white";
}); count = 0;

// Random messages array
const messages = [
  "Vanakkam da! 😎",
  "Super click! 🔥",
  "Nalla try! 👍",
  "Awesome! 🎉",
  "Oru click ready! 💪"
];

// Random color function
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

document.getElementById("btn1").addEventListener("click", function() {
  count++;
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById("text").innerText = randomMessage;
  document.getElementById("counter").innerText = "Click count: " + count;
  document.body.style.backgroundColor = getRandomColor();
});

document.getElementById("btn2").addEventListener("click", function() {
  count = 0;
  document.getElementById("text").innerText = "Vanakkam!";
  document.getElementById("counter").innerText = "Click count: " + count;
  document.body.style.backgroundColor = "white";
});



