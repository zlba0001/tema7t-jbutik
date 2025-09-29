console.log("product list loaded…");
const produktContainer = document.querySelector(".product_list_container");
// const billedePath = "https://kea-alt-del.dk/t7/images/webp/640/" + billedeID + ".webp";

getData("https://kea-alt-del.dk/t7/api/products");

function getData(url) {
  fetch(url).then((res) => res.json().then((data) => showProducts(data)));
}

function showProducts(products) {
  console.log("products", products);
  products.forEach((product) => {
    console.log("productdisplayname", product.productdisplayname);
    produktContainer.innerHTML += `
     <article class="produkt_kort">
       <a href="produkt-dynamisk.html?id=${product.id}">
         <img src= "https://kea-alt-del.dk/t7/images/webp/640/${product.id}.webp" alt"="Produktnavn"></img>
         <h3>${product.productdisplayname}</h3>
         <p class="price">${product.price}</p>
       </a>
     </article>
  `;
  });
}
