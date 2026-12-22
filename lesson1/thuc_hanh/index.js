import http from "http";
import { customers } from "./data.js";

const app = http.createServer((request, response) => {
  const endpoint = request.url;
  switch (endpoint) {
    // với endpoint /customers
    case "/customers":
      response.end(JSON.stringify(customers));
      break;

    case "/orders/highvalue":
      response.end(
        "Viết API để lấy danh sách các đơn hàng có tổng giá trị (totalPrice) trên 10 triệu",
      );
      break;

    // nếu không khớp bất kỳ một endpoint nào
    default:
      const parts = endpoint.split("/");

      const path_1 = parts[1];

      const id = parts[2];

      const path_3 = parts[3];

      // 2. Lấy thông tin chi tiết của một khách hàng
      if (path_1 === "customers" && id) {
        const customer = customers.find((item) => item.id === id);

        // Nếu tìm thấy customer thì trả về thông tin customer, nếu không tìm thấy thì trả về thông báo lỗi
        if (customer) {
          response.end(JSON.stringify(customer));
        } else {
          // Nếu không tìm thấy customer thì trả về thông báo lỗi
          response.end(`Customer with id ${id} not found!`);
        }
      } else if (path_1 === "customers" && id && path_3 === "orders") {
        // 3. Lấy danh sách đơn hàng của một khách hàng cụ thể
        const filteredOrders = orders.filter(
          (order) => order.customerId === id,
        );

        // Nếu tìm thấy orders thì trả về thông tin orders, nếu không tìm thấy thì trả về thông báo lỗi
        if (filteredOrders.length > 0) {
          response.end(JSON.stringify(filteredOrders));
        } else {
          // Nếu không tìm thấy orders thì trả về thông báo lỗi
          response.end(`No orders found for customer with id ${id}`);
        }
      } else {
        response.end(`Error, Notfound API!`);
      }
      break;
  }
});

app.listen(8080, () => {
  console.log("Server is running!");
});
