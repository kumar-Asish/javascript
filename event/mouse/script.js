const card=document.querySelector(".card");
const container=document.querySelector(".container");

let count=1;

// mousedown 
// card.addEventListener('mousedown',(e)=>{
//     const newcard=document.createElement("div");
//     newcard.classList.add('card');
//     newcard.textContent=count++;
//     container.append(newcard);
// })

// mouseup
// card.addEventListener('mouseup',(e)=>{
//     const newcard=document.createElement("div");
//     newcard.classList.add('card');
//     newcard.textContent=count++;
//     container.append(newcard);
// })

// mouseenter
// card.addEventListener('mouseenter',(e)=>{
//     const newcard=document.createElement("div");
//     newcard.classList.add('card');
//     newcard.innerText=count++;
//     container.append(newcard);
// })

// mouseleave
// card.addEventListener('mouseleave',(e)=>{
//     const newcard=document.createElement("div");
//     newcard.classList.add('card');
//     newcard.innerText=count++;
//     container.append(newcard);
// })

// mousemove
card.addEventListener('mousemove',(e)=>{
    const newcard=document.createElement("div");
    newcard.classList.add('card');
    newcard.innerText=count++;
    container.append(newcard);
})
