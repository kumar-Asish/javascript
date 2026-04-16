// const parent=document.querySelector(".parent");
// console.log(parent);
// console.log(parent.children);
// console.log(parent.children[2]);

// for (let i = 0; i< parent.children.length; i++) {
//   console.table(parent.children[i].innerHTML);
//     }

// console.log(parent.firstElementChild)
// const u=parent.firstElementChild;
// u.style.color="green";
// u.style.fontSize="2.2rem"
// const r = document.querySelector(".day");
// console.log(r);
// console.log(r.parentElement);
// console.log(r.nextElementSibling);
// const t=document.querySelectorAll(".day");
// const k=t[1].nextElementSibling;
// console.log(k);

// console.log(parent.childNoodes)




// create new html elements

const div =document.createElement("div");
console.log(div)
div.setAttribute("class","main");
div.setAttribute("id","text");
div.setAttribute("title","asish");
div.style.backgroundColor="orangered";
div.style.padding="1.2rem"
div.style.textAlign="center";
div.style.fontSize="2.4rem";
div.style.borderRadius="1.2rem"
// div.innerText="Tech Asish";
const test=document.createTextNode("Wellcome our Youtube channel Tech Asish");
div.appendChild(test);
document.body.appendChild(div)