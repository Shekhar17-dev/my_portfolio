var typed = new Typed("#element", {
  strings: ["Web Developer", "Graphic Designer", "Video Editor"],
  typeSpeed: 40,
  backSpeed:40,
  loop: true,
});

const scriptURL =
  "https://script.google.com/macros/s/AKfycbyPNd9r8Kg9v9wQjUZ2vjss6uWs_ph_QPlanQjabYj4R-zdDbUhXp-ymBxfmaeAMvWNnw/exec";
const form = document.forms["submit-to-google-sheet"];
const mssg = document.getElementById("mssg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      mssg.innerHTML = "Thanks For Subscribing !";
      mssg.style.fontSize = "6px";
      mssg.style.color = "#e94051ff";
      mssg.style.marginLeft = "40%";
    })
    .catch((error) => console.error("Error!", error.message));
});
