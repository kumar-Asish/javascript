const cl=document.querySelector(".form");
const para=document.querySelector(".para");

cl.addEventListener("click",()=>{
    console.log("input clicked");
})

// cl.addEventListener("dblclick",()=>{
//     console.log(" input double clicked");
// })

// cl.addEventListener('input',(event)=>{
//     console.log(event.target.value);
//     para.innerText = event.target.value;
// })

//change event
cl.addEventListener('change',(event)=>{
    console.log(event)
    console.log(event.target.value);
    para.innerText=event.target.value;
})