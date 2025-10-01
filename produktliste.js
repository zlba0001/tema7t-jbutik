console.log("produktliste loaded…");

const container = document.querySelector(".product_list_container");
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");

fetch(`https://kea-alt-del.dk/t7/api/products?category=${category}`)
  .then((res) => res.json())
  .then((products) => {
    let html = "";
    products.forEach((product) => {
      let cardClass = "produkt_kort";
      let priceHTML = `<p class="price">${product.price} kr.</p>`;

      if (product.soldout) {
        cardClass = "produkt_kort_udsolgt";
      } else if (product.discount) {
        cardClass = "produkt_kort_nedsat";
        const newPrice = Math.round(product.price - (product.price * product.discount) / 100);
        priceHTML = `
          <p class="price">
            ${newPrice} kr.
            <span class="old_price">${product.price} kr.</span>
          </p>
        `;
      }

      html += `
        <article class="${cardClass}">
          <a href="produkt.html?id=${product.id}">
            <img src="https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt="${product.productdisplayname}">
            <h3>${product.productdisplayname}</h3>
            ${priceHTML}
          </a>
        </article>
      `;
    });
    container.innerHTML = html;
  });
