// let countries = ["argentina","spain","portugal","france","egypt","morocco"]
// let winner = "spain"
// let btn = document.querySelector("button")
// btn.onclick=()=>{
//     let countries = ["argentina","spain","portugal","france","egypt","morocco"]
//     let winner = "spain"
//     for(let i=0; i < countries.length; i++){

//         if(countries[i] === winner ){
//         console.log("its there")
//     }else{
//         console.log("not found")
//     }
// }

// }
// console.log("hello")

// // loops and arrays
// // find item
// let fruits = ["mango", "orange","grapes","banana"]
// let find = "grapes"
// for(let i=0;i<fruits.length;i++){
//     if(find === fruits[i]){
//         console.log("mango mil gya h at" + i)
//     }else{
//         console.log("nhi mila")
//     }
// }

// // update array
// let scores = [10,20,30,60]
// for(let i=0;i<scores.length;i++){
//     scores[i] = scores[i]+5
        
// }
//     console.log(scores)


// // break
// let names= ["haya","ayesha","amna","laraib","alyza"]
// let matchFound = false
// for(let i=0;i<=5;i=0){
//     if(names[i] === "ayesha"){
//         matchFound = true;
//         break;

//     }
// }

// lower case  upper case
// let cities = ['karachi',"lahore","peshawar"]
// let input = prompt("search your city")
// let searching = input.toLowerCase();
// let found = false
// for(let i=0;i<cities.length;i++){
//     if(cities[i] === searching){
//         console.log("found" )
//     }else{
//         console.log("not found")
//     }
// }

// to add elements

let btn = document.querySelector("button")
let userInput = document.querySelector("input")
let array = [] 
btn.onclick=()=>{

    
    let name = userInput.value
    array.push(name)
    console.log(array)
    
    let final = document.querySelector(".result")

    final.innerText = array

}

// slice
let names = ["haya","ayesha","laraib"]
let part = names.slice(0,1)
console.log(part)


// characters conversion
let name = "HaYa"
let firstChar = name.slice(0,1).toLowerCase()
let otherChar = name.slice(1,4).toUpperCase()

console.log(firstChar)
console.log(firstChar + otherChar)


// mask card number
let card = "123456"
let mask = card.slice(-4)// it means print last four only
let seperate = card.slice(-2)//it means it print last two digit only
console.log(seperate)


console.log(mask)

