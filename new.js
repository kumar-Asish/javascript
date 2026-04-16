// const parent=document.querySelector(".parent");
// console.log(parent);
// console.log(parent.children);
// console.log(parent.children[2]);
// console.log(parent.children[2].innerText);
// console.log(parent.children[2].textContent="Friday");


// for(let i=0;i<parent.children.length;i++)
// {
//     // console.log(parent.children[i].innerHTML);
//     parent.children[i].style.color="orangered";
//     parent.children[i].style.fontSize="2.5rem";
//     parent.children[i].style.backgroundColor="white";
//     parent.children[i].style.borderRadius="10px";
//     parent.children[i].style.marginTop="15px";
//     parent.children[i].style.textAlign="center";

// }

// const dayOne=document.querySelector('.day');
// console.log(dayOne);

// console.log(dayOne.parentElement);
// console.log(dayOne.nextElementSibling);
// console.log("NODES: ",parent.childNodes);

// create a new element
// const div=document.createElement("h1");
// console.log(div)
// div.className="main";
// // div.id="myId";
// div.id=Math.round(Math.random()*10+1);
// div.setAttribute("title","title generated")
// div.style.backgroundColor="green";
// div.style.padding="12px";
// const addtext = document.createTextNode("Tech Asish");
// div.appendChild(addtext);
// document.body.appendChild(div);

// edit and remove
function lang(langname)
{
    const li =document.createElement("li");
    li.innerHTML=`${langname}`;
    document.querySelector(".language").appendChild(li)
}
lang("HTML")
// another way

function langoptimize(lang)
{
    const li = document.createElement("li");
    li.appendChild(document.createTextNode(lang));
    document.querySelector('.language').appendChild(li);
}
langoptimize("Python");
langoptimize("C++");
langoptimize("Typesrcipt");
