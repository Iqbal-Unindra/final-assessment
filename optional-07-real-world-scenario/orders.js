// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
let orders;

// TODO: selesaikan fungsi addOrder
// fungsi menambah data order
function addOrder(customerName, items) {
  const totalHarga = items.reduce((acc, item) => acc + item.price, 0);
  const newOrder = {
    id: generateUniqueId(),
    customerName,
    items,
    totalHarga,
    status: "menunggu pesanan",
  };
  orders.push(newOrder);
}

// TODO: selesaikan fungsi updateOrderStatus
// update order status
function updateOrderStatus(orderId, status) {
  const order = orders.find((order) => order.id === orderId);
  if (order) {
    order.status = status;
  }
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
// menghitung harga orderan
function calculateTotalRevenue() {
  return orders
    .filter((order) => order.status === "finish")
    .reduce((acc, order) => acc + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
// menghapus data orderan
function deleteOrder(id) {
  orders = orders.filter((order) => order.id !== id);
}

export {
  orders,
  addOrder,
  updateOrderStatus,
  calculateTotalRevenue,
  deleteOrder,
};
