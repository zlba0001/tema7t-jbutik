console.log("index loaded…");

const container = document.querySelector(".category_list_container");

fetch("https://kea-alt-del.dk/t7/api/categories")
  .then((res) => res.json())
  .then((categories) => {
    let html = "";
    categories.forEach((cat) => {
      html += `
        <article class="category_card">
          <a href="produktliste.html?category=${cat.category}">
            ${cat.category}
          </a>
        </article>
      `;
    });
    container.innerHTML = html;
  });
