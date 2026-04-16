
let b;
b=window.prompt("what is your name? ");
b=Number.parseInt(b);
b+=1
// document.getElementById("mys").onclick=function(){
//     b=document.getElementById("my").value;
//     document.getElementById("myh1").textContent=`${b}`
// }
document.getElementById("a").textContent=b
console.log(b);
console.log(typeof(b));