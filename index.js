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

// ÖVNINGSUPPGIFT 5

//1. For

let names = ["Hanna","Brandon","Gertrud","Harry","Joakim","Brandon"];


// names.forEach(name => console.log(name));

//2. Map

let numberArray = [10,22,8,6,4,2,1,3,5,7,9,31];

let doubled = numberArray.map(num => num*2);
// console.log(doubled);

//3. Filter

let evenNumbers = numberArray.filter((num) => {return num % 2 === 0})
// console.log(evenNumbers);

//4. Reduce

let total = numberArray.reduce((acc,curr) => {return acc+curr});
// console.log(total);

//5. Find

let above10 = numberArray.find(num => num>20);

// console.log(above10);

//6. findIndex

let myIndex = names.findIndex((name) => name === "Brandon");
// console.log(myIndex);


//7. 
let isAnyNegative = numberArray.some(num => num < 0 );

// console.log(isAnyNegative);
//8. 

let allArePositive = numberArray.every((num) => num > 0);
// console.log(allArePositive);

//9. Push & Pop();

// numberArray.unshift(99);
let pushReturn = numberArray.push(99,100,101);

let popReturn = numberArray.pop();
// numberArray.shift();

console.log(pushReturn, popReturn);
console.log(numberArray);

//sort

numberArray.sort((a,b)=> a-b)
console.log(numberArray);

//Array-methods SLUT