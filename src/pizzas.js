const pizzas = [
  {
    id: 1,
    name: "Napolitana",
    price: 15000,
    ingredients: ["Tomate", "Mozzarella", "Albahaca"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_cl.jpg?alt=media&token=6a9a33da-5c00-49d4-9080-784dcc87ec2c"
  },
  {
    id: 2,
    name: "Española",
    price: 18000,
    ingredients: ["Tomate", "Mozzarella", "Jamón", "Aceitunas"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media&token=18b2b821-4d0d-43f2-a1c6-8c57bc388fab"
  },
  {
    id: 3,
    name: "Pepperoni",
    price: 17000,
    ingredients: ["Tomate", "Mozzarella", "Oregano"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_com.jpg?alt=media&token=e7cde87a-08d5-4040-ac54-90f6c31eb3e3"
  },
  {
    id: 4,
    name: "Margherita",
    price: 14000,
    ingredients: ["Tomate", "Mozzarella", "Albahaca fresca"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-2000595_640_c.jpg?alt=media&token=61325b6e-a1e0-441e-b3b5-7335ba13e8be"
  },
  {
    id: 5,
    name: "Hawaiana",
    price: 16000,
    ingredients: ["Tomate", "Mozzarella", "Jamón", "Piña"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1693909_640_c.jpg?alt=media&token=b8e47b72-fb11-4093-b8c0-43c4b9ba38e8"
  },
  {
    id: 6,
    name: "Cuatro Quesos",
    price: 19000,
    ingredients: ["Mozzarella", "Parmesano", "Roquefort", "Provolone"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media&token=18b2b821-4d0d-43f2-a1c6-8c57bc388fab"
  }
];

// Array que simula el carrito de compras (como estudiante)
const pizzaCart = [
  {
    id: 1,
    name: "Napolitana",
    price: 15000,
    ingredients: ["Tomate", "Mozzarella", "Albahaca"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1239077_640_cl.jpg?alt=media&token=6a9a33da-5c00-49d4-9080-784dcc87ec2c",
    count: 2
  },
  {
    id: 5,
    name: "Hawaiana",
    price: 16000,
    ingredients: ["Tomate", "Mozzarella", "Jamón", "Piña"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fpizza-1693909_640_c.jpg?alt=media&token=b8e47b72-fb11-4093-b8c0-43c4b9ba38e8",
    count: 1
  },
  {
    id: 6,
    name: "Cuatro Quesos",
    price: 19000,
    ingredients: ["Mozzarella", "Parmesano", "Roquefort", "Provolone"],
    img: "https://firebasestorage.googleapis.com/v0/b/apis-varias-mias.appspot.com/o/pizzeria%2Fcheese-164872_640_com.jpg?alt=media&token=18b2b821-4d0d-43f2-a1c6-8c57bc388fab",
    count: 1
  }
];

export default pizzas;
export { pizzaCart };