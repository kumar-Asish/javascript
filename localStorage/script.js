const nameTag=document.querySelector('.name-tag');
const nameInput =document.querySelector('.name');
const ageTag=document.querySelector('.age-tag');
const ageInput =document.querySelector('.age');

// nameTag.innerHTML = localStorage.myName;
// nameTag.innerText=localStorage.getItem('myName');
// nameInput.addEventListener('input',(ele)=>{
//     // localStorage.myName=ele.target.value;
//     localStorage.setItem('myName',ele.target.value);
//     nameTag.innerText=localStorage.getItem('myName');
// })

// ageTag.innerHTML=localStorage.getItem('myAge');
// ageInput.addEventListener('input',(ele)=>{
//     localStorage.setItem('myAge',ele.target.value);
//     ageTag.innerHTML=localStorage.getItem('myAge');
// })

const myData=JSON.parse(localStorage.getItem('myData')) ||{};
if(myData.name)
    nameTag.innerHTML =myData.name;
if(myData.age)
    ageTag.innerHTML=myData.age;
nameInput.addEventListener('input',(ele)=>{
    myData.name=ele.target.value;
    localStorage.setItem('myData',JSON.stringify(myData));
    nameTag.innerHTML= ele.target.value;
})
ageInput.addEventListener('input',(ele)=>{
    myData.age=ele.target.value;
    localStorage.setItem('myData',JSON.stringify(myData));
    ageTag.innerHTML =ele.target.value;
})