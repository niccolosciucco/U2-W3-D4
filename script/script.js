const url = "https://api.pexels.com/v1/search?query=";
const auth = "d4zgNNnQaWtkYoBDKPf1fxtUX6ZMo8xI7n8Hc61Z7HG0AX9tgpyVQ0sb";

const load = function (animal) {
  const finalUrl = url + animal;

  fetch(finalUrl, {
    headers: {
      Authorization: auth,
    },
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Errore nella risposta del server: " + response.status);
      }
    })
    .then((data) => {
      console.log(data);
      const imgElements = document.querySelectorAll("img");
      const text = document.querySelectorAll(".text-muted");

      for (let i = 0; i < imgElements.length; i++) {
        imgElements[i].src = data.photos[i].src.large;
      }

      let index = 0;

      text.forEach((t) => {
        t.innerHTML = data.photos[index].id;
        index++;
      });

      const link = document.querySelectorAll("a");
      link.forEach((a) => {
        a.setAttribute("href", "./details.html?id=" + data.photos[index].id);
      });
    })
    .catch((err) => {
      console.log("Errore nella chiamata al server: ", err);
    });
};

const btn = document.querySelectorAll(".editable");
btn.forEach((button) => {
  button.innerHTML = "Hide";

  button.addEventListener("click", function (e) {
    e.target.parentElement.parentElement.parentElement.parentElement.parentElement.remove();
  });
});
