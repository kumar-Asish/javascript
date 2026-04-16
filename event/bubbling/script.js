const green =document.querySelector(".green");
const red =document.querySelector(".red");
const blue =document.querySelector(".blue");
const aqua =document.querySelector(".aqua");

green.addEventListener("click",(e)=>{
    console.log("Green Event Listener")
})

red.addEventListener("click",(e)=>{
    console.log("Red Event Listener")
})

blue.addEventListener("click",(e)=>{
    console.log("Blue Event Listener")
})

aqua.addEventListener("click",(e)=>{
    console.log("Aqua Event Listener")
})