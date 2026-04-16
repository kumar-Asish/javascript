const start = document.getElementById('start');
const stop = document.getElementById('stop');


// create random color generate function

const randomColor = () => {
    const hexCode = '0123456789ABCDEF';
    colorCode = '#';

    for (let i = 0; i < 6; i++)
        colorCode += hexCode[Math.floor(Math.random() * 16)];

    return colorCode;
}

let useColor;

// start color change 

start.addEventListener('click', () => {
    useColor = setInterval(() => {
        document.body.style.backgroundColor = randomColor();
    }, 1000);
})

// stop color change

stop.addEventListener('click', () => {
    clearInterval(useColor);
    document.body.style.backgroundColor = 'white';
})
