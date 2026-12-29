const product = {
    id: 1,
    type: "shirt",
    location:{
        city: "mumbai"
    }
}

const product_2 = {
    ...product
    // location:{
    //     city:"mira raod"
    // }
}

console.log(product);
console.log(product_2);

product_2.location.city = "mumbra"

console.log(product);
console.log(product_2);