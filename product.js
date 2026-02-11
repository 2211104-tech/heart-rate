const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 1200,
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL.jpg",
    description: "High quality wireless headphones with noise cancellation."
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 2500,
    rating: 4.2,
    image: "https://m.media-amazon.com/images/I/61w3x6dRpWL.jpg",
    description: "Fitness smart watch with heart rate monitor."
  },
  {
    id: 3,
    title: "Gaming Mouse",
    price: 800,
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/61UxfXTUyvL.jpg",
    description: "High precision gaming mouse with RGB lights."
  }
];

const id = localStorage.getItem("productId");
const product = products.find(p => p.id == id);

document.getElementById("details").innerHTML = `
  <img src="${product.image}">
  <h2>${product.title}</h2>
  <p>${product.description}</p>
  <h3>₹ ${product.price}</h3>
  <p>⭐ ${product.rating}</p>
  <button>Add to Cart</button>
`;
