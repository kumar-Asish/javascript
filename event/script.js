const select=document.getElementById("btn");
select.addEventListener('click',dateshow);

function dateshow()
{
    const jk=document.getElementById("demo");
    jk.innerHTML=Date();
}

const h=document.querySelector("h1");
function sayhi()
{
    console.log("Hiii! Asish kumar Bera")
}
h.onclick=sayhi;