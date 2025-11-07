//Arrow function

function greeting(name){
    return "Hello " + name
}

const greeting2 = (lang, name) => {

    let greet;
    if(lang === "Spanish"){
        greet = "Hola!"
    } else {
        greet = "English"
    }
    
    return greet + " " + name
}

//Loops
let arr = [];
let newArr = [];
for(let x=0; x<arr.length;x++){
    if(arr[x] % 2 === 0){
        newArr.push(arr[x]);
    }
}

//Array-metoder - map,filter,includes

let fruits = ["Apple","Banana","Mango","Peach"]
//Map - MUTERAR INTE 

let milkshakes = fruits.map((fruit, index) => `#${index}: ${fruit} milkshake`);

let numbers = [2,10,20,50]
let doubles = numbers.map(num => num*2 )

//Push - MUTERAR
// fruits.push("Pear");

console.log(milkshakes);

//FILTER - MUTERAR INTE

const noBananas = fruits.filter((fruit, i) => fruit !== "Banana")
// console.log(noBananas);

let studentAges = [25,64,33,15,22,28];
let over30 = studentAges.filter(x => {return x >= 30})
// console.log(over30);


//Includes

let favoriteFruits = ["Mango","Watermelon","Kiwi","Peach"];

let groceryList = fruits.filter(x => favoriteFruits.includes(x));
// console.log(groceryList);

//Reduce

let numbers2 = [1,2,3,4,5];

let totalValue = numbers2.reduce((total,currentValue) => {
    // console.log(total,currentValue);
    return total + currentValue})       

// console.log(totalValue);
//Sort

let heights = [120,174,184,134,166,156,159,152]
let products = [{
    name: "Tvål",
    price: 149
},{
    name: "Tandkräm",
    price: 59
},{
    name: "Kebab",
    price: 299
}]
products.sort((a,b) => a.price - b.price);

console.log(products);