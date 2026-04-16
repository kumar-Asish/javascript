
const containerEl=document.querySelector(".container");
const btnplayEl=document.querySelector(".btn-again");
const btncheckEl=document.querySelector(".btn-check");
const hidenumEl=document.querySelector(".hide-num");
const msgEl=document.querySelector(".massage");
const inputnumEl=document.querySelector(".input-number");
const highEl=document.querySelector(".high-score");
const scoreEl=document.querySelector(".score");``

const randnumber=Math.trunc(Math.random()*100)+1;
let score=100;
let highscore=0;

 btncheckEl.addEventListener('click',()=>{
    const guess=parseInt(inputnumEl.value);
    
    if(guess)
    {
        if(guess!=randnumber)
        {
            if(score>1)
            {
                score--;
                scoreEl.textContent=score;

                msgEl.textContent=guess>randnumber ?"Too High": "Too Low";
                scoreEl.textContent=score;
            }
            else
            {
                msgEl.textContent="You've Lossed the Game";
                containerEl.style.backgroundColor="#fff";
                scoreEl.textContent=0;
            }
        }
        else
        {
            hidenumEl.textContent=randnumber;
        }
    }
    else
    {
        msgEl.textContent="Please Enter the Number:: ";
    }
 })
