const products = [
  { id: 1, name: "Apple", category: "fruits", price: "$3", img: "https://media.istockphoto.com/id/614871876/photo/apple-isolated-on-wood-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=GxR5a1dtDlF0-n6JA1p33uIxXLOzzfKOBr84zEtRtB8=" },
  { id: 2, name: "Carrot", category: "vegetables", price: "$2", img: "https://media.istockphoto.com/id/2150710300/photo/overhead-view-of-freshly-sliced-organic-carrots-on-cutting-board.webp?a=1&b=1&s=612x612&w=0&k=20&c=Gvrez1vGK4kLbxBYnL_37_k573MhRZYOU9d8d25WGIg=" },
  { id: 3, name: "Milk", category: "dairy", price: "$4", img: "https://media.istockphoto.com/id/1222018207/photo/pouring-milk-into-a-drinking-glass.webp?a=1&b=1&s=612x612&w=0&k=20&c=bmxPDO6cZ2RPHXhopZtuhAMLu6qv9aAHEQIV6GBZ2R0=" },
  { id: 4, name: "Broccoli", category: "vegetables", price: "$3", img: "https://media.istockphoto.com/id/518951178/photo/fresh-raw-green-broccoli-in-bowl.webp?a=1&b=1&s=612x612&w=0&k=20&c=bKY-ggS9Dt0GjenJTH8p4dKAx8e8BG3CBrq4Ji36ccw=" },
  { id: 5, name: "Banana", category: "fruits", price: "$2", img: "https://images.unsplash.com/photo-1523667864248-fc55f5bad7e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJhbmFuYXxlbnwwfHwwfHx8MA%3D%3D" },
];


const productList = document.getElementById("product-list");
const categorySelect = document.getElementById("categorySelect");

function renderProducts(category = "all") {
  productList.innerHTML = "";
  const filtered = category === "all" ? products : products.filter(p => p.category === category);

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>${p.price}</p>
    `;
    productList.appendChild(card);
  });
}


renderProducts();

categorySelect.addEventListener("change", (e) => {
  renderProducts(e.target.value);
});

document.querySelectorAll(".category-item").forEach((item) => {
  item.addEventListener("click", () => {
    const cat = item.dataset.category;
    renderProducts(cat);
  });
});

document.querySelectorAll('.offer-card').forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('hovered'));
  card.addEventListener('mouseleave', () => card.classList.remove('hovered'));
});

document.getElementById("discountForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = this.name.value.trim();
  const email = this.email.value.trim();

  if (!name || !email) return;

  alert(`Thanks for signing up, ${name}! A discount code has been sent to ${email}.`);

  this.reset();
});

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('productCarousel');
  const prevArrow = document.querySelector('.prev-arrow');
  const nextArrow = document.querySelector('.next-arrow');

  const scrollAmount = 300; // Adjust this value to change how far the carousel scrolls

  // Event listener for the "next" arrow
  nextArrow.addEventListener('click', () => {
    carousel.scrollLeft += scrollAmount;
  });

  // Event listener for the "previous" arrow
  prevArrow.addEventListener('click', () => {
    carousel.scrollLeft -= scrollAmount;
  });
});