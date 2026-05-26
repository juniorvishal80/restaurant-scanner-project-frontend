 window.onload = function () {
    loadMenu();

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
};
 let editingId = null;
const API_URL = "http://localhost:8080/admin/menu";



function loadMenu() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            let menuList = document.getElementById("menuList");
            menuList.innerHTML = "";

            data.forEach(item => {
                menuList.innerHTML += `
                    <div class="menu-card">
                        <img src="${item.image}" class="food-image">

                        <div class="menu-info">
                            <h3>${item.Name}</h3>
                            <p class="description">${item.Description}</p>
                            <p class="price">₹${item.Price}</p>
                            <p class="category">${item.category}</p>

                            <div class="admin-btns">
                                <button class="edit-btn" onclick="editMenuItem(
                                    ${item.id},
                                    '${item.Name}',
                                    '${item.Description}',
                                    ${item.Price},
                                    '${item.image}',
                                    '${item.category}'
                                )">Edit</button>

                                <button class="delete-btn" onclick="deleteMenuItem(${item.id})">
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            });
        });
}

function addMenuItem() {
    let menu = {
        Name: document.getElementById("name").value,
        Description: document.getElementById("description").value,
        Price: document.getElementById("price").value,
        image: document.getElementById("image").value,
        category: document.getElementById("category").value
    };

    let url = API_URL;
    let method = "POST";

    if (editingId !== null) {
        url = `${API_URL}/${editingId}`;
        method = "PUT";
    }

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(menu)
    })
    .then(response => response.json())
    .then(() => {
        alert(editingId === null ? "Menu item added successfully" : "Menu item updated successfully");

        editingId = null;
        clearForm();

        document.getElementById("addBtn").innerText = "Add Menu";
        loadMenu();
    });
}

function editMenuItem(id, name, description, price, image, category) {
    editingId = id;

    document.getElementById("name").value = name;
    document.getElementById("description").value = description;
    document.getElementById("price").value = price;
    document.getElementById("image").value = image;
    document.getElementById("category").value = category;

    document.getElementById("addBtn").innerText = "Update Menu";
}

function deleteMenuItem(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(response => response.text())
    .then(() => {
        alert("Menu item deleted");
        loadMenu();
    });
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("price").value = "";
    document.getElementById("image").value = "";
    document.getElementById("category").value = "";
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

