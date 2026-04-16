// try and catch part
// try
// {
//     console.log(a);
// }
// catch(err)
// {
//     console.dir(err.message);
// }
// finally
// {
//     console.log("Hello world")
// }
// console.log(56+19)


// optional chaining

const user=
{
    name:"Asish kumar Bera",
    age: 19,
    address:{
        city:"kolkata"
    }
    
}

// console.log(user.address && user.address.city)

// optional chaining 
console.log(user.address?.city);

