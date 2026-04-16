const auth = "d4zgNNnQaWtkYoBDKPf1fxtUX6ZMo8xI7n8Hc61Z7HG0AX9tgpyVQ0sb";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const loadDetail = function () {
  const finalUrl = `https://api.pexels.com/v1/photos/${id}`;

  console.log("Caricamento foto ID:", id);

  fetch(finalUrl, {
    headers: {
      Authorization: auth,
    },
  })
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error(
          "Errore nell'acquisizione del risultato: ",
          response.status,
        );
      }
    })
    .then((photo) => {
      console.log(photo);
      const div = document.querySelector("#main-div");
      div.innerHTML = `
        <div class="card">
          <img src="${photo.src.large}" class="card-img-top" alt="${photo.alt}">
          <div class="card-body">
              <h5 class="card-title">${photo.photographer}</h5>
              <p class="card-text">
                <a href="${photo.photographer_url}" target="_blank">Profilo Fotografo</a>
              </p>
              <a href="./pexels-start.html" class="btn btn-primary">Torna alla Home</a>
          </div>
        </div>`;
    })
    .catch((err) => console.error("Errore nella chiamata al server:", err));
};

loadDetail();
