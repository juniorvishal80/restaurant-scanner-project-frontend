function loadKitchenOrders() {
    fetch("http://localhost:8080/admin/orders")
        .then(res => res.json())
        .then(data => {
            let kitchenOrders = document.getElementById("kitchenOrders");
            kitchenOrders.innerHTML = "";

            let orders = data.filter(order =>
                order.status === "NEW" || order.status === "PREPARING"
            );

            orders.forEach(order => {
                let itemsHtml = "";

                order.items.forEach(item => {
                    itemsHtml += `
                        <div class="item">
                            ${item.Name} × ${item.quantity}
                        </div>
                    `;
                });

                let buttonText = order.status === "NEW"
                    ? "Start Cooking"
                    : "Mark as Ready";

                kitchenOrders.innerHTML += `
                    <div class="kitchen-card">
                        <h2>Table ${order.tableNumber}</h2>
                        <span class="status ${order.status}">
                            ${order.status}
                        </span>

                        ${itemsHtml}

                        <button class="kitchen-btn"
                            onclick="updateKitchenStatus(${order.id}, '${order.status}')">
                            ${buttonText}
                        </button>
                    </div>
                `;
            });
        });
}

function updateKitchenStatus(id, status) {
    let newStatus = status === "NEW" ? "PREPARING" : "READY";

    fetch(`http://localhost:8080/order/${id}?status=${newStatus}`, {
        method: "PUT"
    })
    .then(res => res.json())
    .then(() => {
        loadKitchenOrders();
    });
}

loadKitchenOrders();
setInterval(loadKitchenOrders, 3000);