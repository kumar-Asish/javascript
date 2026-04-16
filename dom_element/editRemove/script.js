function addlanguage(lang){
    const li=document.createElement("li");
    li.innerHTML=`${lang}`;
    const test=document.querySelector(".language");
    test.appendChild(li);
}
addlanguage("python");
addlanguage("React js");


// optimization method
function addoptlanguage(langName)
{
    const li =document.createElement("li");
    const addText=(document.createTextNode(langName));
    li.appendChild(addText);
    document.querySelector(".language").appendChild(li);
}

addoptlanguage("Golang")


// edit
const secondlang=document.querySelector("li:nth-child(2)");
// secondlang.innerHTML="mojo";
const li=document.createElement("li");
li.textContent="django"
secondlang.replaceWith(li);

// remove
const lang=document.querySelector("li:last-child");
lang.remove();