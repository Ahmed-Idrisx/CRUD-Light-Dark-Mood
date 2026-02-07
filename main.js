// Get Elements
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let search = document.getElementById("search");
let tbody = document.querySelector("#tbody");

// Global Variables
let mood = "create";
let searchMood = "title";
let tmpIndex;
let productsArray = [];

// Check Local Storage First
if (localStorage.getItem("product")) {
  productsArray = JSON.parse(localStorage.getItem("product"));
}
showProducts();

// Add Product
submit.onclick = function () {
  // Chick Validation
  if (
    title.value === "" ||
    price.value === "" ||
    category.value === "" ||
    count.value > 10
  ) {
    return;
  }
  // Create Object of Inputs
  let newProductObject = {
    title: title.value.toLowerCase(),
    price: price.value,
    taxes: taxes.value || 0,
    ads: ads.value || 0,
    discount: discount.value || 0,
    total: total.innerHTML.replace("Total: ", ""),
    category: category.value.toLowerCase(),
  };

  if (mood === "create") {
    let productCount = count.value || 1;
    for (let i = 0; i < productCount; i++) {
      productsArray.push(newProductObject);
    }
  } else {
    productsArray[tmpIndex] = newProductObject;
    mood = "create";
    submit.innerHTML = "Create";
    count.style.pointerEvents = "all";
  }
  clearInputs();
  getTotal();
  showProducts();

  saveToLocalStorage();
};

// get total
function getTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = `Total: ${result}`;
    total.style.background = "#4CAF50";
  } else {
    total.innerHTML = "Total: ";
    total.style.background = "#E91E63";
  }
}

// Save To Local Storage
function saveToLocalStorage() {
  localStorage.setItem("product", JSON.stringify(productsArray));
}

// Clear Inputs
function clearInputs() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}

// read
function showProducts() {
  getTotal();

  tbody.innerHTML = "";
  productsArray.forEach((product, index) => {
    let tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${product.title}</td>
        <td>${product.price}</td>
        <td>${product.taxes}</td>
        <td>${product.ads}</td>
        <td>${product.discount}</td>
        <td>${product.total}</td>
        <td>${product.category}</td>
        <td><button onclick="updateProduct(${index})">Update</button></td>
        <td><button onclick="deleteProduct(${index})">Delete</button></td>
    `;

    tbody.appendChild(tr);
  });

  showDeleteAllButton();
}

// Show Delete All Button
function showDeleteAllButton() {
  let deleteDiv = document.querySelector("#deleteAll");

  if (productsArray.length > 0) {
    deleteDiv.innerHTML = `
      <button onclick="deleteAll()">
        Delete All (${productsArray.length})
      </button>
    `;
  } else {
    deleteDiv.innerHTML = "";
  }
}

// delete All Functionality
function deleteAll() {
  localStorage.clear();
  productsArray = [];
  showProducts();
}

// delete
function deleteProduct(index) {
  productsArray.splice(index, 1);
  saveToLocalStorage();
  showProducts();
}

// Update Product
function updateProduct(index) {
  let product = productsArray[index];

  title.value = product.title;
  price.value = product.price;
  taxes.value = product.taxes;
  discount.value = product.discount;
  ads.value = product.ads;
  count.value = product.count;
  category.value = product.category;
  getTotal();

  mood = "update";
  tmpIndex = index;

  count.style.pointerEvents = "none";
  submit.innerHTML = "Update";

  scroll({
    top: 0,
    behavior: "smooth",
  });
}

// Get Search Mood
function getSearchMood(type) {
  if (type === "searchByTitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
  }
  search.placeholder = `Search By ${searchMood}`;

  search.focus();
  search.value = "";
  showProducts();
}

// Search Functionality
function searchData(value) {
  let rows = "";

  productsArray.forEach((product, index) => {
    if (product[searchMood].toLowerCase().includes(value.toLowerCase())) {
      rows += `
        <tr>
          <td>${index + 1}</td>
          <td>${product.title}</td>
          <td>${product.price}</td>
          <td>${product.taxes}</td>
          <td>${product.ads}</td>
          <td>${product.discount}</td>
          <td>${product.total}</td>
          <td>${product.category}</td>
          <td><button onclick="updateData(${index})">Update</button></td>
          <td><button onclick="deleteData(${index})">Delete</button></td>
        </tr>
      `;
    }
  });

  tbody.innerHTML = rows;
}

// Dark / Light Mode Toggle (More Than 3 hours)
const toggleBtn = document.getElementById("toggleMode");
toggleBtn.onclick = function () {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.innerHTML = `☀️`;
    localStorage.setItem("mode", "dark");
  } else {
    toggleBtn.innerHTML = `🌙`;
    localStorage.setItem("mode", "light");
  }
};

window.onload = function () {
  const mode = localStorage.getItem("mode");
  if (mode === "dark") {
    document.body.classList.add("dark-mode");
    document.body.classList.remove("light-mode");
    toggleBtn.innerHTML = `☀️`;
  } else {
    document.body.classList.add("light-mode");
    document.body.classList.remove("dark-mode");
    toggleBtn.innerHTML = `🌙`;
  }
};
