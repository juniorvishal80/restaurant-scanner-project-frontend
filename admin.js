let params = new URLSearchParams(window.location.search);

let selectedStatus = params.get("status");

let allOrders = [];
let lastOrderCount = 0;


function loadOrders() {
    fetch("http://localhost:8080/admin/orders")
    .then(res => res.json())
    .then(data => {
        console.log("Orders:", data);
        allOrders = data;
        if(soundEnabled && lastOrderCount !== 0 && data.length > lastOrderCount) {
    document.getElementById("orderSound").play();
}

        updateDashboard(data);

       

       renderOrders(); 
    })
    .catch(err => console.error(err));
}
function updateDashboard(data) {

    let itemCounts = {};

    let totalOrders = data.length;

    let newOrders = data.filter(order =>
        order.status === "NEW"
    ).length;

    let deliveredOrders = data.filter(order =>
        order.status === "DELIVERED"
    ).length;

    let pendingOrders = data.filter(order =>
        order.status !== "DELIVERED"
    ).length;

    let totalRevenue = 0;

    data.forEach(order => {

        if(order.items && order.items.length > 0) {

            order.items.forEach(item => {

                totalRevenue += item.Price * item.quantity;

                if(itemCounts[item.Name]) {

                    itemCounts[item.Name] += item.quantity;

                } else {

                    itemCounts[item.Name] = item.quantity;
                }
            });
        }
    });

    let topItem = "-";
    let maxCount = 0;

    for(let item in itemCounts){

        if(itemCounts[item] > maxCount){

            maxCount = itemCounts[item];
            topItem = item;
        }
    }

    document.getElementById("totalOrders").innerText =
        totalOrders;

    document.getElementById("newOrders").innerText =
        newOrders;

    document.getElementById("deliveredOrders").innerText =
        deliveredOrders;

    document.getElementById("pendingOrders").innerText =
        pendingOrders;

    document.getElementById("topItem").innerText =
        topItem + " (" + maxCount + ")";

    document.getElementById("totalRevenue").innerText =
        "₹" + totalRevenue.toFixed(2);
}
function filterOrders(status) {

    selectedStatus = status;

    if(status === "ALL") {
        document.getElementById("filterTitle").innerText =
            "All Orders";
    } else {
        document.getElementById("filterTitle").innerText =
            status + " Orders";
    }

    renderOrders();
}
function renderOrders() {
    if (!selectedStatus) {

    document.getElementById("filterTitle").innerText =
        "Select Order Category";

    document.getElementById("orders").innerHTML =
        "<h3>Please select order category</h3>";

    return;
}

    let data = allOrders;
    data = data.sort((a, b) => b.id - a.id);

    if (selectedStatus === "PENDING") {

    data = allOrders.filter(order =>
        order.status !== "DELIVERED"
    );

}
else if (selectedStatus !== "ALL") {

    data = allOrders.filter(order =>
        order.status === selectedStatus
    );
}
    let output = "";

    data.forEach(order => {
        let total = 0;

        output += `
            <div class="order-card">
                <h3>Order ID: ${order.id}</h3>
                <p>Status: ${order.status}</p>
                <p>Table: ${order.tableNumber}</p>

                <p>Phone: ${order.phoneNumber}</p>
                <p>Time: ${order.orderTime}</p>
        `;

        if (order.items && order.items.length > 0) {
            order.items.forEach(item => {
                let itemTotal = 
                item.Price * item.quantity;
                total += itemTotal;
                output += `
                <p>${item.Name} x ${item.quantity} = ₹${itemTotal}</p>`;
            });
        } else {
            output += `<p>No items</p>`;
        }

        output += `
                <h4>Total: ₹${total}</h4>
                <button onclick="updateStatus('${order.id}', '${order.status}')">
                    Next Status
                </button>
            </div>
        `;
    });

    document.getElementById("orders").innerHTML = output;
}
let soundEnabled = false;

function enableSound() {
    let sound = document.getElementById("orderSound");

    sound.play()
        .then(() => {
            sound.pause();
            sound.currentTime = 0;
            soundEnabled = true;
            alert("Sound enabled!");
        })
        .catch(err => {
            console.error("Sound permission error:", err);
        });
}

function updateStatus(id, currentStatus) {

    let newStatus = "";

    if (currentStatus === "NEW") {
        newStatus = "PREPARING";
    } 
    else if (currentStatus === "PREPARING") {
        newStatus = "READY";
    } 
    else if (currentStatus === "READY") {
        newStatus = "DELIVERED";
    } 
    else {
        alert("Order already delivered");
        return;
    }

    fetch(`http://localhost:8080/order/${id}?status=${newStatus}`, {
        method: "PUT"
    })
    .then(res => res.json())
    .then(() => {
        alert("Status updated to " + newStatus);
        loadOrders();
    })
    .catch(err => console.error("Update failed:", err));
}

loadOrders();

setInterval(() => {
    loadOrders();
}, 3000);
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

window.onload = function () {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
};