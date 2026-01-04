console.log("JavaScript Events");

console.log("Solution # 01");
    const chgColour = document.querySelector("#chgColour");
    chgColour.addEventListener("click", function () {
        console.log("Color Changed");
        const rndmClr = Math.floor(Math.random() * 15688512).toString(16)
        document.body.style.backgroundColor = `#${rndmClr}`;
        
    })

console.log("Solution # 02");
    const darkMode = document.querySelector("#darkMode");
    darkMode.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        darkMode.textContent = document.body.classList.contains("dark")
        ? "Light Mode"
        : "Dark Mode";
    });

console.log("Solution # 03");
    const ul = document.querySelector("#ul");

    ul.addEventListener("click", function(event){
        if (event.target.tagName === "LI") {
            event.target.remove();   
        }
    });

console.log("Solution # 04");
    const increase = document.querySelector("#increase");
    const decrease = document.querySelector("#decrease");
    const showNum =document.querySelector("#showNum")

    let num = 0;
    increase.addEventListener("click", function(){
        num++;
        showNum.innerHTML = num;
    })
    decrease.addEventListener("click", function(){
        num--;
        showNum.innerHTML = num;
    })

console.log("Solution # 05");
    const disableBtn = document.querySelector("#disableBtn");
    disableBtn.addEventListener("click", function(){
        disableBtn.disabled = true;
    })

console.log("Solution # 06");
const countT = document.querySelector("#countT");
const countR = document.querySelector("#countR");

let countTxt = countT.value.length;
countR.innerHTML = countTxt;

console.log("Solution # 07");
const password = document.querySelector("#password");
const pswdResult = document.querySelector("#pswdResult");
const lenghtBtn = document.querySelector("#lenghtBtn");

lenghtBtn.addEventListener("click", function(){
    if (password.value.length >= 8) {
        pswdResult.innerHTML = "Strong Password";        
    }else { pswdResult.innerHTML = "Weak Password";
    }
})