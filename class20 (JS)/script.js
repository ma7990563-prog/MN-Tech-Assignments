let itemAdd = document.querySelector(".Add")
let userInput = document.querySelector(".text")
let adding = document.querySelector(".adding-item")
let array = []
itemAdd.onclick=()=>{
    array.push(userInput.value)
    console.log(array)
    for(let i=0;i<array.length;i++){
        console.log(array[i])
    }


    
}