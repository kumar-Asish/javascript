// random colour generator

const randomColor = () => {
    const hexVal = "0123456789ABCDEF"
    let code = "#";

    for (let i = 0; i < 6; i++) {
        code +=hexVal[Math.floor(Math.random() * 16)]
    }
    return code ;

}

// select the button

const start = document.querySelector("#start");
const stop = document.querySelector("#stop");

let op;

const startChangingColor = ()=>{

    op=setInterval(()=>{
        document.body.style.backgroundColor = randomColor();
    },1000)
};


const stopChangingColor =() =>{

    clearInterval(op);
    document.body.style.backgroundColor='white'
};

start.addEventListener('click',startChangingColor);
stop.addEventListener('click',stopChangingColor);
