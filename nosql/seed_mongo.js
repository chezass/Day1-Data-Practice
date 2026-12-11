// Модель документа: заказ целиком (агрегат)
// Запуск: mongosh practice nosql/seed_mongo.js

use practice

db.orders.drop()

db.orders.insertMany([
  {
    status: "paid",
    createdAt: new Date("2026-12-07T14:30:00Z"),
    customer: {
      id: 15,
      name: "Пользователь 15",
      email: "user15@example.com"
    },
    items: [
      { productId: 3, name: "Товар 3", quantity: 2, price: 412.50 },
      { productId: 8, name: "Товар 8", quantity: 1, price: 525.00 }
    ],
    total: 1350.00
  },
  {
    status: "new",
    createdAt: new Date("2026-12-08T10:00:00Z"),
    customer: {
      id: 3,
      name: "Пользователь 3",
      email: "user3@example.com"
    },
    items: [
      { productId: 1, name: "Товар 1", quantity: 1, price: 237.00 }
    ],
    total: 237.00
  },
  {
    status: "shipped",
    createdAt: new Date("2026-12-09T09:15:00Z"),
    customer: {
      id: 15,
      name: "Пользователь 15",
      email: "user15@example.com"
    },
    items: [
      { productId: 3, name: "Товар 3", quantity: 1, price: 412.50 },
      { productId: 12, name: "Товар 12", quantity: 3, price: 180.00 }
    ],
    total: 952.50
  }
])

db.orders.createIndex({ "customer.id": 1 })
db.orders.createIndex({ "items.productId": 1 })

print("Заказы клиента 15:")
printjson(db.orders.find({ "customer.id": 15 }).toArray())

print("Заказы с товаром 3:")
printjson(db.orders.find({ "items.productId": 3 }).toArray())
