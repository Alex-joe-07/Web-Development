console.log("")










// ---------------------------------------
// 🎯 CODING CHALLENGE
// Predict karo, phir verify karo: obj2 = obj1 karo, obj2 ka nested field mutate karo, obj1 print karo. Phir obj3 = {...obj1} karo, usme nested field mutate karo, obj1 phir se print karo — nested sharing surprise karega. Kyu — log mein samjhao.


// 1. Nested object
let obj1 = {
    name: "Umair",
    age: 21,
    address: { 
        city: "Mumbai" 
    }
};
console.log(obj1);

let obj2 = obj1 

obj2.address.city = "mira road"



console.log(obj1);
console.log(obj2);


let obj3 = {...obj1, 
    address:{
         city: "Naya Nagar"
}}
console.log(obj3);

let obj4 = JSON.stringify(obj3,null ,2)
console.log(` this is the final result of obj3 : ${obj4}`)

console.log(JSON.parse(obj4,null,2))


console.log(JSON.parse(JSON.stringify(obj3)));
