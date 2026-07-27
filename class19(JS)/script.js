let marks = Number(document.querySelector(".obtained").value);
let button = document.querySelector(".calculate");
    let final = document.querySelector("result-div")




button.onclick=()=>{
    let marks = Number(document.querySelector(".obtained").value);
    let show = document.querySelector('.grade-show')

    if (marks > 100 || marks <0){
        console.log('error')
        show.innerText = "error"
        alert("Invalid Marks")
        

    }else if (marks >=90){
        console.log("A+ grade")
        show.innerText = "A+ Grade" + "👑"
        let final = document.querySelector(".result-div")
        final.style.backgroundColor = "rgba(46, 204, 113, 0.85)"
        let r = document.querySelector(".remarks")
        r.innerText = " Keep setting the bar high!"

    }else if (marks >=80){
        console.log("A grade")
        show.innerText = "A Grade " +  "👏"
        let r = document.querySelector(".remarks")
        r.innerText = "Just a little more to reach the top!"

    }else if (marks >=70){
        console.log("B grade")
        show.innerText = "B Grade" + "👍"
        let final = document.querySelector(".result-div")
        final.style.backgroundColor = "rgba(241, 196, 15, 0.85)"
        let r = document.querySelector(".remarks")
        r.innerText = " Keep pushing yourself."
    }else if (marks >= 60){
        console.log("C grade")
        show.innerText = "C Grade"+"👌"
        let final = document.querySelector(".result-div")
        final.style.backgroundColor = "rgba(230, 126, 34, 0.85)"
        let r = document.querySelector(".remarks")
        r.innerText = "Stay consistent and work harder."
    }else{
        console.log("fail")
        show.innerText = "Fail"+"🚨"
        let final = document.querySelector(".result-div")
        final.style.backgroundColor = "rgba(231, 76, 60, 0.85)"
        let r = document.querySelector(".remarks")
        r.innerText = "You need to work much harder next time."

    }





    
}
