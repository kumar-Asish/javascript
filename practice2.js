const items=document.getElementsByClassName("list-items");
console.table(items);
const ui=document.getElementById("items");
ui.style.backgroundColor="black"
ui.style.listStyle="none";
ui.style.display="flex";
ui.style.justifyContent="flex-end";
ui.style.gap="5rem"
ui.style.padding="1.5rem"

// items[2].textContent="Asish"
// items[4].innerHTML="Tech"
// items[4].style.color="white"
// items[4].style.fontSize="1.5rem"
// items.style.fontSize="1.5rem"
const item=document.querySelectorAll("li")
item.forEach(function(g){
    g.style.color="orangered "
    g.style.fontSize="1.5rem"
})