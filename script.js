
const tiers = [
  [10, "Masterpiece"],
  [9, "Legendary"],
  [8, "Phenomenal"],
  [7, "Excellent"],
  [6, "Decent"],
  [5, "Average"],
  [4, "Below Average"],
  [3, "Poor"],
  [2, "Horrible"],
  [1, "Disastrous"]
];

let selected = 10;

function render() {
  const rating = document.getElementById("rating");
  const poster = document.getElementById("posterRatings");

  rating.innerHTML = "";
  poster.innerHTML = "";

  tiers.forEach(([number, name]) => {
    const button = document.createElement("button");

    button.className = "rate" +
      (selected === number ? " active" : "");

    button.innerHTML =
      `<strong>${number}</strong><small>${name}</small>`;

    button.onclick = () => {
      selected = number;
      render();
    };

    rating.appendChild(button);

    const item = document.createElement("div");

    item.className = "poster-rate" +
      (selected === number ? " selected" : "");

    item.innerHTML =
      `<strong>${number}</strong><small>${name}</small>`;

    poster.appendChild(item);
  });
}

function updatePreview() {
  const name = document.getElementById("song").value;

  document.getElementById("songTitle").textContent =
    name || "Nama Lagu";

  render();
}

document.getElementById("photo").onchange = function(event) {
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = function() {
      const cover = document.getElementById("cover");
      cover.src = reader.result;
      cover.hidden = false;
    };

    reader.readAsDataURL(file);
  }
};

document.getElementById("song").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    updatePreview();
  }
});

document.getElementById("update").addEventListener("click", updatePreview);

render();
