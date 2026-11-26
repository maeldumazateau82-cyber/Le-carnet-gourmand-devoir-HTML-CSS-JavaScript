const form = document.querySelector("#formAvis");

// Publier un avis
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const error = document.querySelector("#messageErreur");
  error.textContent = "";

  let name = document.querySelector("#name");
  let newName = document.createElement("strong");
  let showName = document.createTextNode(name.value);

  let Review = document.querySelector("#commentaire");
  let newReview = document.createElement("p");
  let newContent = document.createTextNode(Review.value);

  //   si erreurs
  if (name.value.length < 2) {
    const errorText = document.createTextNode(
      "Le nom doit contenir au moins deux caractères.",
    );
    error.appendChild(errorText);
    return;
  }
  if (Review.value.length < 10) {
    const error = document.querySelector("#messageErreur");
    const errorText = document.createTextNode(
      "Le commentaire doit contenir au moins dix caractères.",
    );
    error.appendChild(errorText);
    return;
  }

  newName.appendChild(showName);

  newReview.appendChild(newContent);

  let currentDiv = document.querySelector("#avisClients");

  let newAvis = document.createElement("div");
  newAvis.appendChild(newName);
  newAvis.appendChild(newReview);
  currentDiv.appendChild(newAvis);

  // Supprimer un avis

  const supprimer = document.createTextNode("Supprimer");
  const boutton = document.createElement("button");
  boutton.appendChild(supprimer);
  newAvis.appendChild(boutton);
  boutton.addEventListener("click", function () {
    newAvis.remove();
  });
  Review.value = "";
  name.value = "";
});
