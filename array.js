//1-masala

const fruits=['Olma', 'Banan', 'Qulupnay', 'Shaftoli', 'Behi'];
console.log(fruits);    

//2-masala

console.log(fruits[0]);


//3-masala

console.log(fruits[4]);


//4-masala

fruits[1]="Uzum";
console.log(fruits);    



//5-masala

fruits.push="Mango";  
console.log(fruits);    


//6-masala

fruits.pop();    
console.log(fruits);    


//7-masala

fruits.unshift("gilos");
console.log(fruits);    


//8-masala

fruits.shift();
console.log(fruits);


//9-masala

console.log(fruits.length);


//10-masala

fruits[2]="olcha";
console.log(fruits);


//11-masala

const fruits2=['apple', 'cherry', 'banana'];
const combined=fruits.concat(fruits2);

console.log(combined);


//12-masala

console.log("Bananing indexi:", fruits2.indexOf("banana"));


//13-masala

console.log(combined.reverse());


//14-masala

let topildi=false;

for (let i=0; i<fruits.length; i++) {
    if(fruits[i]=='red') {
        topildi=true;
        break;
    } 
}

console.log(topildi);


//15-masala

fruits.unshift("Javascript");
fruits.push("Node.js");

console.log(fruits);


