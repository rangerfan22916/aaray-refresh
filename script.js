
let foods = [
  "Pizza",
  "Tacos",
  "Burgers",
  "Pasta",
  "Sushi",
  "Fried Chicken",
  "Ice Cream",
  "Steak",
  "Ramen",
  "Donuts"
];

foods.sort();
let numberedFoods = foods.map((item, index) => `${index + 1}. ${item}`);


let filteredFoods = foods.filter(item => item.startsWith("P"));

let ul = document.getElementById("food-list");

for (let food of filteredFoods) {
  console.log(food); 
  let li = document.createElement("li");
  li.textContent = food;
  ul.appendChild(li);

}





