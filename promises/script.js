// method -1

// const p1 =  new Promise((resolve,reject) =>{
//         setTimeout(()=>{
//         resolve()
//         },5000);
//     })

// p1.then(()=>{
//     console.log("promise consumed")
// })


// mathod -2

// new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res()
//     },3000)
// }).then(()=>{
//     console.log("promise consumed")
// })


// method -3


// const p3=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve({userName:"Asish",password:"123@as"})
//     },2000)
// })

// p3.then((user)=>{
//     console.log(user); //output->{userName:"Asish",password:"123@as"}
//     console.log(user.userName) //output->Asish
// })

// method -4

const p4=new Promise((resolve,reject)=>{
    setTimeout(() => {
        let error=false;
        if(!error)
        {
            resolve({userName:"Batasi Bhakta",password:"8972@asish",email:"asishkrbera3804@gmail.com"})
        }
        else
        {
            reject("ERROR: something went wrong!")
        }
    }, 2000);
})
debugger
p4.then((user)=>{
    console.log(user);
    return user.userName;
}).then((username)=>{   
    console.log(username);
}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("The promise is either resolved or rejected.")
})