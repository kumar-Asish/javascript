// objects literals

const mySym = Symbol('key value 1');
const jsUser ={
    name : "Asish Kumar Bera",
    [mySym] : "key value 2",
    age : 19,
    location : 'siliguri',
    status : 'student',
    email : "asishkrbera3804@gmail.com",
    isLogged : false
}

// method -1 to display
// console.log(jsUser.name);

// method -2 to display
// console.log(jsUser["email"])
// console.log(jsUser["status"])
// console.log(typeof jsUser[mySym])

// value change


// jsUser.email= "gitasish1212@gmail.com";
// Object.freeze(jsUser); // when we using freeze then any value not changeable
// jsUser.email="beraajoy7679@gmail.com"
// console.log(jsUser)

// jsUser.greeting = function(){
//     console.log("Hii ! Asish ");
// }

// jsUser.greetingTwo = function(){
//     console.log(`Hii ! JS user ${this.name} `)
// }
// console.log(jsUser.greeting())
// console.log(jsUser.greetingTwo());

for(let key in jsUser){
    console.log(`${key}: ${jsUser[key]}`);
}