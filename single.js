console.log("product loaded…");

// Hent id fra URL
const id = new URLSearchParams(window.location.search).get("id");
const productUrl = "https://kea-alt-del.dk/t7/api/products/" + id;
const productContainer = document.querySelector(".produkt_detalje");

console.log("produkt:", productUrl);

function getData() {
  console.log("getData ....");
  fetch(productUrl)
    .then((res) => res.json())
    .then(show);
}

function show(data) {
  const basePrice = Number(data.price);
  const discount = Number(data.discount) || 0;
  const soldOut = data.soldout;

  let priceHTML = "";
  let buttonHTML = soldOut ? "" : `<button class="køb_knap">Læg i kurv</button>`;

  if (soldOut) {
    priceHTML = `<p class="soldout">Udsolgt</p>`;
  } else if (discount) {
    const nowPrice = Math.round(basePrice * (1 - discount / 100));
    priceHTML = `
      <p class="old_price">Før: DKK ${basePrice.toLocaleString("da-DK")},-</p>
      <p class="price">Nu: DKK ${nowPrice.toLocaleString("da-DK")},- (${discount}% rabat)</p>
    `;
  } else {
    priceHTML = `<p class="price">DKK ${basePrice.toLocaleString("da-DK")},-</p>`;
  }

  productContainer.innerHTML = `
    <div class="produkt_billede">
      <img src="https://kea-alt-del.dk/t7/images/webp/640/${data.id}.webp" 
           alt="${data.productdisplayname}">
    </div>

    <div class="produkt_info">
      <h2>${data.productdisplayname}</h2>
      <p>Brand: ${data.brandname}</p>
      ${priceHTML}
      <p class="beskrivelse">${data.subcategory}</p>
      ${buttonHTML}
    </div>
  `;
}

getData();
