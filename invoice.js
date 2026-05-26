let params = new URLSearchParams(window.location.search);

let orderId = params.get("orderId");

fetch("http://localhost:8080/order")
.then(res => res.json())
.then(data => {

    let order = data.find(o => o.id == orderId);

    if(!order){
        document.getElementById("invoice").innerHTML =
            "<h2>Order not found</h2>";
        return;
    }

    let total = 0;

    let itemsHtml = "";

    order.items.forEach(item => {

        let itemTotal = item.Price * item.quantity;

        total += itemTotal;

        itemsHtml += `
            <tr>
                <td>${item.Name}</td>
                <td>${item.quantity}</td>
                <td>₹${item.Price}</td>
                <td>₹${itemTotal}</td>
            </tr>
        `;
    });

    document.getElementById("invoice").innerHTML = `
        <div class="invoice-container">

            <h1>Restaurant Invoice</h1>

            <div class="invoice-info">
                <p><b>Order ID:</b> ${order.id}</p>
                <p><b>Name:</b> ${order.customerName}</p>
                <p><b>Phone:</b> ${order.phoneNumber}</p>
                <p><b>Table No:</b> ${order.tableNumber}</p>
                <p><b>Status:</b> ${order.status}</p>
                <p><b>Time:</b> ${order.orderTime}</p>
            </div>

            <table>

                <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                </tr>

                ${itemsHtml}

            </table>

            <div class="total">
                Grand Total: ₹${total.toFixed(2)}
            </div>

            <div class="thanks">
                Thank you for your order ❤️
            </div>

            <button class="print-btn" onclick="window.print()">
                Print Invoice
            </button>

        </div>
    `;
});