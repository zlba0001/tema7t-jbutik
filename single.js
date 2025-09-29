console.log("product loaded…");

// const id = 1525;
const id = new URLSearchParams(window.location.search).get("id");

const productUrl = "https://kea-alt-del.dk/t7/api/products/" + id;
const productContainer = document.querySelector(".produkt_detalje");

console.log("produkt:", productUrl);

function getData() {
  fetch(productUrl)
    .then((res) => res.json())
    .then((data) => show(data));
}

function show(data) {
  console.log("vis data", data);

  productContainer.innerHTML = `
    <div class="produkt_billede">
      <img src="https://kea-alt-del.dk/t7/images/webp/640/${data.id}.webp" 
           alt="${data.productdisplayname}">
    </div>

    <div class="produkt_info">
      <h2>${data.productdisplayname}</h2>
      <p>Brand: ${data.brandname}</p>
      <p class="price">DKK ${data.price},-</p>
      <p class="beskrivelse">${data.subcategory}</p>
      <button class="køb_knap">Læg i kurv</button>
    </div>
  `;
}

getData();
