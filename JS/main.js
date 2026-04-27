const apiUrl = "https://fakestoreapi.com/products";
const container = document.getElementById("products-list");
const addCardForm = document.getElementById("product-form");
const addTitle = document.getElementById("product-title");
const addPrice = document.getElementById("product-price");
const addDescription = document.getElementById("product-description");
const addImage = document.getElementById("product-image");
const submitBtn = document.getElementById("add-product-btn");
let currentEditCard = null;
let isEditing = false;

function renderProducts(products) {
    container.innerHTML = "";
    products.forEach(product => createCard(product));
}

function createCard(product) { 
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src= "${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <div class="line"></div>
        <p id="product-price">${product.price}</p>
        <button class = "edit-btn" >✏️ Edit</button>
        <button class = "delete-btn">🗑️ Delete</button>
        `;
    
    
    card.querySelector(".edit-btn").addEventListener('click', () => {
        isEditing = true;
        currentEditCard = card;
        addTitle.value = product.title;
        addPrice.value = product.price;
        addDescription.value = product.description;
        addImage.value = product.image;
        submitBtn.textContent = "Update Product";
    });
    card.querySelector(".delete-btn").addEventListener('click', () => {
        card.remove();
    });
    
    container.appendChild(card);
}

async function fetchProducts() {
    try {
        const response = await fetch(apiUrl);
        console.log("Status:", response.status);
        if(!response.ok) {
            throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        renderProducts(data);
    } catch (error) {
        console.error("Error fetching data:", error.message);
    }
}
fetchProducts();

addCardForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newProduct = {
        title: addTitle.value.trim(),
        price: addPrice.value.trim(),
        description: addDescription.value.trim(),
        image: addImage.value.trim()
    };  
    if(!newProduct.title || !newProduct.price || !newProduct.description || !newProduct.image) {
        alert("Please fill in all fields");
        return;
    }
    if (isEditing && currentEditCard) {
        currentEditCard.querySelector("h3").textContent = newProduct.title;
        currentEditCard.querySelectorAll("p")[0].textContent = newProduct.description;
        currentEditCard.querySelectorAll("p")[1].textContent = newProduct.price;
        currentEditCard.querySelector("img").src = newProduct.image;
        submitBtn.textContent = "Add Product";
        isEditing = false;
        currentEditCard = null;
    } else {
        createCard(newProduct);
    }
    addCardForm.reset();
});