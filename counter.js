const decrese=document.getElementById("decre");
const rest=document.getElementById("reset");
const increament=document.getElementById("incre");
const countlabel=document.getElementById("countlabel");
let count=0;
increament.onclick=function()
{
    count++;
    countlabel.textContent=count;
}
decrese.onclick=function()
{
    count--;
    countlabel.textContent=count;
}
rest.onclick=function()
{
    count=0;
    countlabel.textContent=count;
}