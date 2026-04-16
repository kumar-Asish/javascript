// const btn=document.querySelector("button");
// const image=document.querySelector("img");

// btn.addEventListener('click',()=>{
//     const xhr=new XMLHttpRequest();
//     console.log(xhr);
    
//     xhr.responseType='JSON'
//     xhr.addEventListener('load',()=>{// when any api is slow then first time response value is null when load function is apply then after a time period response value is updated.
//         // console.log(JSON.parse(xhr.response));//to convert json file to object
//         image.src=xhr.response.message;
//     })

//     xhr.open('GET','https://dog.ceo/api/breeds/image/random');
//     xhr.send();
// })



const image = document.querySelector('img')
const button = document.querySelector('button')

button.addEventListener('click', () => {
  const xhr = new XMLHttpRequest()

  xhr.responseType = 'json'

  xhr.addEventListener('load', () => {//when any api is slow then first time response value is null when load function is apply then after a time period response value is updated.
    image.src = xhr.response.message
    console.log(xhr);
  })

  // xhr.onload = () => {
  //   image.src = xhr.response.message
  //   console.log(xhr)
  // }

  xhr.open('GET', 'https://dog.ceo/api/breeds/image/random')
  xhr.send()
})