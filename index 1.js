
  document.addEventListener('DOMContentLoaded', () => {
  loadCategories();
  loadAllTrees();
});

function loadAllTrees() {
  fetch('https://openapi.programming-hero.com/api/plants')
  .then(res => res.json())
  .then(data => renderPlants(data.plants)); 
}

function loadCategories() {
  fetch('https://openapi.programming-hero.com/api/categories')
    .then(res => res.json())
    .then(data => {
      console.log('Fetched categories:', data.categories); 
      renderCategories(data.categories); 
    })
    .catch(err => console.error('Category fetch failed:', err));
}

function renderCategories(categories) {
  const list = document.getElementById('category-list');
  list.innerHTML = '';

  const allBtn = document.createElement('li');
  allBtn.innerHTML = `
    <button onclick="loadAllTrees()" class="w-full px-6 py-2 rounded hover:bg-green-700 hover:text-white transition">
      All Trees
    </button>
  `;
  list.appendChild(allBtn);

  categories.forEach(cat => {
    const li = document.createElement('li');
    li.innerHTML = `
      <button class="w-full px-6 py-2 rounded hover:bg-green-700 hover:text-white transition"
              onclick="loadCategory(${cat.id})")">
        ${cat.category_name}
      </button>
    `;
    list.appendChild(li);
  });
}

function loadCategory(id) {
  console.log('Category ID clicked:', id);
  fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    .then(res => res.json())
    .then(data => {
      console.log('Loaded categor=', data);
      renderPlants(data.plants); // or data.plants if that's the correct key
    })
    .catch(err => console.error('Failed to load category:', err));
}



  function renderPlants(plants) {
  const grid = document.getElementById('plant-grid');
  grid.innerHTML = ''; // Clear previous cards

  plants.forEach(plant => {
    
    const fixedImage = plant.image.replace('ibb.co.com', 'ibb.co');

    
    const card = document.createElement('div');
    card.className = 'bg-white shadow-md rounded-lg p-4 flex flex-col items-center';

    
    card.innerHTML = `
      <img src="${fixedImage}" alt="${plant.name}" class="w-full h-32 object-cover rounded-md" />
      <h2 class="mt-3 font-bold text-green-700 cursor-pointer hover:underline"
          onclick="loadPlantDetail(${plant.id})">${plant.name}</h2>
      <p class="text-sm text-gray-600 text-center">${plant.description}</p>
      <span class="mt-2 inline-block px-3 py-1 bg-green-100 text-green-600 text-xs rounded-full">${plant.category}</span>
      <p class="mt-2 font-semibold">$${plant.price}</p>
      <button onclick='addToCart(${JSON.stringify(plant)})' class="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
        Add to Cart
      </button>
    `;

    
    grid.appendChild(card);
  });
}


function loadPlantDetail(id) {
  fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then(res => res.json())
    .then(data => showModal(data.data));
}

function showModal(plant) {
  document.getElementById('modal-image').src = plant.image;
  document.getElementById('modal-name').innerText = plant.name;
  document.getElementById('modal-description').innerText = plant.description;
  document.getElementById('modal-category').innerText = `Category: ${plant.category}`;
  document.getElementById('modal-price').innerText = `Price: $${plant.price}`;
  document.getElementById('tree-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('tree-modal').classList.add('hidden');
}


let cart = [];

function addToCart(plant) {
  cart.push(plant);
  updateCartUI();
}

function updateCartUI() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';

  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'flex justify-between items-center';

    li.innerHTML = `
      <span>${item.name}</span>
      <span>$${item.price}</span>
      <button onclick="removeFromCart(${index})" class="text-red-600 font-bold ml-2">❌</button>
    `;

    cartList.appendChild(li);
  });

  // ✅ Update total
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cart-total').innerText = `Total: $${total}`;
}

function removeFromCart(index) {
  cart.splice(index, 1); // ✅ Remove item
  updateCartUI();        // ✅ Re-render cart
}


