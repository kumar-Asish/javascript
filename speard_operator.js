let num=[1,2,3,4,5,6,67,8,9];
let maximum=Math.max(...num);
let minimum=Math.min(...num);
console.log(`Maximum number is : ${maximum}`);
console.log(`Minmum number is: ${minimum}`);


// string
let name="Tech Asish";
let u=[...name].join("-");
console.log("name is:");
console.log(u);


let n=["Asish","Subhajeet"];
let k=["Vikram","Hrishikeasha"];
let uni=[...n,...k];
console.log(uni);