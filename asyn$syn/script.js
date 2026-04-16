const btn=document.querySelector('.block-btn');

btn.addEventListener('click',()=>{
    const start=Date.now();
    let current=start;

    while(start+5000 >current) //when we click button then browser not working for 5 sec
    {
        current=Date.now();
    }
})