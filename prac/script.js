const countryContainer=document.querySelector('.country-container');


fetch('https://restcountries.com/v3.1/all')
.then((resolve) =>resolve.json())
.then((data)=>{
    data.forEach((country)=>{
        const countryCard=document.createElement('a');
        countryCard.classList.add('country-card');
        
        const cardHTML=
        `
        <img src="${country.flags.svg}" alt="south georgia flag">
                <div class="card-text">
                    <h3 class="country-name">South Georgia</h3>
                    <p><b>Population ::</b>292759</p>
                    <p><b>Region ::</b>Antarctica</p>
                    <p><b>Capital ::</b>King Edward Point</p>
                </div>
        `
        countryCard.innerHTML=cardHTML;
        countryContainer.append(countryCard);
    })
})