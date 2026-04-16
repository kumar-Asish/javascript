// async function anystring() {
//     return "asish"
// }


// async function getData(){
//     return "javascript"
// }
// let dataPromise = getData();
// dataPromise.then((res)=>console.log(res));



// const  p=new Promise ((res)=>{
//     res("Promise Resolved Value !!")
// })
// async function data(){
//     return p;
// }
// const dataPrint = data();
// dataPrint.then((reslove)=>console.log(reslove))

// ----------------------------------------------
// How to handle promise without async /await ?

// At first create a promise 
// const pro =new Promise (function (res,rej){
//     res("Promise Resolved Value !!");
// });

// create a normal function 
// function getData(){
//     pro.then((reslove)=>console.log(reslove));
// }

// call the function 
// getData();


// -------------------------------------------
// How to handle promise using async/await

// At first create a promise
// const pro =new Promise (function(reslove, reject){
//     reslove("Promise resloved with aync value!!");
// })

// create a async function 
// async function getdata(){
//     const val = await pro;
//     console.log(val);
// }

// call the function
// getdata();

// ----------------------------------------------------------------

// what is major different b/w normal promise and async/await promise

// const prom1 = new Promise(function (reslove,reject){
//     setTimeout(()=>{
//     reslove("Resolved the promise1!");
//     },10000)
// })

// const prom2 = new Promise(function (reslove,reject){
//     setTimeout(()=>{
//     reslove("Resolved the promise2!");
//     },5000)
// })

// async/await function
// async function getData(){
//     // js Engine was wait for promise to resloved
//     console.log("Hello World")
//     let value1 = await prom1;
//     console.log("Tech Asish1111");
//     console.log(value1);

//     let value2 = await prom2;
//     console.log("Tech Asish2222");
//     console.log(value2);
// }

// normal function
// function getData(){
//     // js Engine will not wait for promise to be resloved
//     prom.then((res)=>console.log(res));
//     console.log("Tech Asish");
// }
// getData();


// fetch api using async/await
const API_URL= "https://api.github.com/users/TechAsish1212"

async function handleApi()
{
    const data = await fetch(API_URL);
    const jsonvalue = await data.json();
    console.log(jsonvalue);
}
handleApi()