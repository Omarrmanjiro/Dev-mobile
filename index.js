//Ex1

var x=5;
let y=10;
const z=15;

x=6;
y=11;
//z=16 error

console.log(`${x},${y},${z}`);

//Ex2


function testScope(){
    if(true){
        var a="var visible partout";
        let b="visible Bloc";
        console.log(`${b}`);
    }
    console.log(`${a}`);
}

testScope();


//Ex 3

function sayHello(name){
    return `Bonjour ${name}`;
}
const sayHelloArrow=(name)=>`Bonjour ${name}`;
//doesnt need the return keyword while the other needs it
console.log(`${sayHello("achraf")}`);
console.log(`${sayHelloArrow("hilali")}`);



//Ex 4

const person ={
    name:"Sara",
    sayHelloOB: function(){
        console.log(`Bonjour ${this.name}`);
    },
    sayHelloArrowOB:()=>{
        console.log(`Bonjour ${this.name}`);
        //this has no meaning or existing inside the arrowed function 
    },
};
person.sayHelloOB();
person.sayHelloArrowOB();





//Ex5

const fruits=["pomme","banane","orange"];
fruits.push("kiwi");//add att the end of the array
fruits.pop();//pops the last one 
console.log(fruits);

//Ex6

const nums=[1,2,3,4,5];
console.log(nums.map(n=>n*2));
console.log(nums.filter(n=>n%2===0));
console.log(nums.reduce((sum,n)=>sum+n,0));


//Ex7
console.log(nums.find(n=>n>3));//find number greater than 3
console.log(nums.some(n=>n<0));//see if theres a number is smaller than 0
console.log(nums.every(n=>n>0));////see if all the number are greater than 0


//Ex8
const user={id:1,name:"Ali",city:"Rabat"};
const {name,city}=user;
console.log(`${name} habite a ${city}`);

//Ex9
const p = new Promise((resolve) => {
    setTimeout(() => resolve("Opération terminée !"), 3000);
    });
    p.then(
        function(value){console.log(`good`)},
        function(error){console.log(`bad`)

        }
    );
//Ex10

async function getUsers() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        
       
        data.forEach(user => {
            console.log(user); 
        });
        
    } catch (e) {
        console.error("Erreur :", e.message);
    }
}

getUsers();
//Ex11
const names = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${names}, il est ${hour}h`);//the output :Bonjour Nadia, il est 17h

//Ex12
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);//[1, 2, 3, 4]
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);//we the sum of the given numbers
    }
    console.log(sum(1, 2, 3, 4));

    const settings = { theme: null };
    console.log(settings.theme ?? "light"); // light
    const user2 = { profile: { email: "x@y.com" } };
    console.log(user2.profile?.email);
    console.log(user2.address?.city);//undefined
    
    
//Gestion de produits

const produits = [
    { nom: "Cola", prix: 8.5, expireLe: "2026-09-11" },
    { nom: "Matina", prix: 1, expireLe: "2027-09-21" },
    { nom: "Danone", prix: 8, expireLe: "2030-01-09" },
];

const aujourdHui = new Date();
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);


console.log("Produits valides :");
valides.forEach(produit => console.log(produit));

console.log("Total :", total, "DH");

        
    








