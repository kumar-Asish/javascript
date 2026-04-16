let num1=[12,14,11,22,33,44,55,56,77,78];
for(let i=0;i<num1.length;i++)
    {
    console.log(num1[i]);
}

// forEach loop
console.log("foreach loop");
let num=[1,2,3,4,5,6];
num.forEach((element)=>{
    console.log(element*element);
})

// Array.from
let arr="Asish";
let u=Array.from(arr);
console.log("Array.from");
console.log(u);

// for...of
console.log("for of");
for(let i of num){
    console.log(i);
}

// for...in
console.log("for in");
for(let k in num)
{
    console.log(k);
}

// for in value print
console.log("for in values");
for(let uni in num)
{
    console.log(num[uni]);
}

// map

let y=[1,3,5,6,7,8];
console.log("map")
let k=y.map((value,index,arr)=>
{
    console.log(value,index,arr);
    // return value+1;
    return value+index;
})
console.log(k);


// filter 
let num2=[1,2,3,4,12,14,15,34,10];
console.log("Filter");
let num3=num2.filter((n)=>
{
    return n<10;
})
console.log(num3);


// reduce
let num4=[1,2,3,4,5,6,7,9];
const newfun=(h1,h2)=>
{
    return h1+h2;
}
let newarr=num4.reduce(newfun);
console.log("Array reduce form");
console.log(newarr);