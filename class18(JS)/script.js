let add = document.querySelector(".add")

let minus = document.querySelector(".subtract")

let multiplication = document.querySelector(".multiply")
let division = document.querySelector(".divide")
let equalTo = document.querySelector(".equal")
let number1 = Number(document.querySelector("#n1").value)
let number2 = Number(document.querySelector("#n2").value)
// let operator = '';
console.log(number1)


add.onclick = () =>{
    
    operator = '+';
    console.log(operator)
    


}
minus.onclick = () =>{
     operator = '-';
     console.log(operator)
}
multiplication.onclick =() =>{
     operator = '*'
     console.log(operator)

}
division.onclick=()=>{
    operator = '/';
    console.log(operator)
    
}
// equal on click
equalTo.onclick = ()=>{
    if(operator === "+"){
    let number1 = Number(document.querySelector("#n1").value);

    let number2 = Number(document.querySelector("#n2").value);
    let sum = number1 + number2
    console.log(sum)
    let final = document.querySelector(".result")
    let answer = final.innerText =   sum;

        

    } else if (operator === "-"){
    let number1 = Number(document.querySelector("#n1").value)
    let number2 = Number(document.querySelector("#n2").value)
    let sub = number1 - number2
    console.log(sub)
    let final = document.querySelector(".result")
    let answer = final.innerText = sub;


    } else if (operator === "*"){
        let number1 = Number(document.querySelector("#n1").value)
    let number2 = Number(document.querySelector("#n2").value);
    let mult = number1 * number2
    console.log(mult)
    let final = document.querySelector(".result")
    let answer = final.innerText = mult;

    }else if (operator === "/"){
    let number1 = Number(document.querySelector("#n1").value)
    let number2 = Number(document.querySelector("#n2").value)
    let div = number1 / number2
    console.log(div)
    if(number2 === 0){
        alert("Enter number 2 other than zero")
    }else{
        let final = document.querySelector(".result")
        let answer = final.innerText = div;

    }

    }

    
}