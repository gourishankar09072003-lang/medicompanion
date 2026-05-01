const API = "https://medicompanion.onrender.com";

const input = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");
const detailsBox = document.getElementById("details");

// 🔍 Search (autocomplete)
input.addEventListener("input", async () => {
  const query = input.value.trim();

  if (!query) {
    suggestionsBox.innerHTML = "";
    return;
  }

  try {
    const res = await fetch(`${API}/search?q=${query}`);
    const data = await res.json();

    suggestionsBox.innerHTML = "";

    data.forEach(name => {
      const div = document.createElement("div");
      div.textContent = name;
      div.classList.add("suggestion");

      div.onclick = () => loadMedicine(name);

      suggestionsBox.appendChild(div);
    });

  } catch (err) {
    console.error("Search error:", err);
  }
});


// 📋 Load Medicine Details
async function loadMedicine(name) {
  try {
    const res = await fetch(`${API}/medicine/${name}`);
    const m = await res.json();

    suggestionsBox.innerHTML = "";

    detailsBox.innerHTML = `
      <div class="card">
        <h2>${m.name}</h2>

        <div class="section"><b>Category:</b> ${m.category_and_action || "N/A"}</div>

        <div class="section"><b>Indications:</b><br>
          ${m.medicine_indications || "N/A"}
        </div>

        <div class="section"><b>Side Effects:</b><br>
          ${m.medicine_side_effects || "N/A"}
        </div>

        <div class="section"><b>Contraindications:</b><br>
          ${m.contra_indications || "N/A"}
        </div>

        <div class="section"><b>Dosage:</b><br>
          Adult: ${m.adult || "N/A"}<br>
          Child: ${m.child || "N/A"}
        </div>

        <div class="section"><b>Warning:</b><br>
          ${m.warning || "N/A"}
        </div>

        <div class="section"><b>Availability:</b><br>
          ${m.availability || "N/A"}
        </div>
      </div>
    `;

  } catch (err) {
    console.error("Details error:", err);
  }
}


// 🔧 Register Service Worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(() => console.log("✅ Service Worker registered"))
      .catch(err => console.log("❌ Service Worker failed:", err));
  });
}