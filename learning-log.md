this is interesting 
node -v - for version 
new Date() - for date
.toLocalDateString() - 20/12/2026




day 03
console.log - ye use hota h output ko terminal ya browser me hai to browser console ke liye 
console.table - use karte jab multiple console.log ki zaroorat hoti h 
syntax - console.table([val1,val2,val3]) 

const id = "12132aav" - constant cant change and function and block scope
let username = 'alex' - function and block scope but change in when scope changes
var password = 1234
anotherPassword = 5678 --this also act like var only



JavaScript is dynamically typed, meaning variable types are checked at runtime rather than before the code runs.


 Short aur simple answer: ++a sirf a + 1 nahi hai, yeh a = a + 1 ka shortcut hai.

 Jab JavaScript let b = ++a padhta hai, to woh background mein ye 2 lines chalata hai:

 a = a + 1; (Is line ne a ko permanently 10 se 11 kar diya)

 let b = a; (Phir woh naya 11 b mein copy hua)

 Isliye a aur b dono 11 ho gaye—b ki wajah se a change nahi hua, balki ++ operator ne khud a ko overwrite karke 11 bana diya.

 Agar aap chahte ki a 10 hi rahe aur b 11 ho, to ++a ke bajaye simple a + 1 likhna padta:

 JavaScript
 let a = 10;
 let b = a + 1; // a = 10 hi rahega, b = 11 banega





JSON.stringify(obj1,null,2) --- object into api format 
JSON.parse(api, null, 2) --- api format into object format  








# Day 7 — Learning Log: JS Memory, Mutation, Shallow vs Deep Copy

## Core Takeaways
* **Primitives vs Objects:** Primitives (`number`, `string`, `boolean`) value copy karte hain; objects/arrays heap address share karte hain.
* **`++a` vs Reference Leak:** `++a` khud `a` ko overwrite karta hai (`a = a + 1`), jabki objects mein `obj2 = obj1` same reference share karne se leak hota hai.
* **Shallow Copy (`{ ...obj1 }`):** Sirf outer level copy hota hai; andar ke nested objects shared rehte hain jab tak unhe naya object na diya jaye.
* **Deep Copy (`JSON.parse(JSON.stringify(original))`):** Nested objects ki alag copy banata hai (quick JSON hack). Agar data already API se JSON string aaya hai to sirf `JSON.parse(apiData)` kaafi hai; modern code mein `structuredClone()` zyada safe hota hai.
* **Debugging / Logging:** `${obj}` se `[object Object]` aata hai. Readable output ke liye `console.log("obj:", obj)` ya `JSON.stringify(obj, null, 2)` use karo.

## Real-App Impact
* React / state updates mein direct mutation avoid karne ke liye copies banate hain.
* Deep nesting ya snapshots (`memory.js`, undo/reset) mein shallow copy ke nested leaks se bachne ke liye deep copy ka idea zaroori hai.

## Caveats to Remember
* `JSON.parse(JSON.stringify(x))` functions, `undefined`, aur circular references drop/break karta hai; `Date` string ban jaata hai.
* `JSON.parse(str, reviver)` ka 2nd argument indentation nahi hota (`null, 2` sirf `stringify` mein kaam karta hai).

## Done Today
* Challenge verify kiya (`obj2 = obj1`, `{ ...obj1 }`, nested mutation logs).
* `memory.js` ke liye shallow (`{ ...obj1 }`) vs deep (`JSON.parse(JSON.stringify(original))`) comparison samjha.