const countryContainer=document.querySelector('.container');
const filterByRegion=document.querySelector(".filter-container");
const darkBtn=document.querySelector('.dark-mode');
const modeText=document.querySelector('span');
const icon=document.querySelector('i');
const searchInput=document.querySelector(".search-container input");

let allCountriesData;
fetch('https://restcountries.com/v3.1/all')
.then((resolve) =>resolve.json())
.then((data)=>{
    randerCountries(data);
    allCountriesData=data;
})

filterByRegion.addEventListener('change',(event)=>{
    fetch(`https://restcountries.com/v3.1/region/${filterByRegion.value}`)
.then((resolve) =>resolve.json())
.then(randerCountries)  
})


darkBtn.addEventListener('click',()=>{
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark'))
    {
        modeText.innerText="Light Mode";
        icon.classList.replace("fa-moon","fa-sun");
    }
    else
    {
        modeText.innerText="Dark Mode";
        icon.classList.replace("fa-sun","fa-moon");
    }
})

function randerCountries(data)
{
    countryContainer.innerHTML=''
    data.forEach((country)=>{
        // console.log(country.flags);
        const countryCard=document.createElement('a');
        countryCard.classList.add('card');
       countryCard.href = `/project1/country.html?name=${country.name.common}`

const cardHTML=
`
<img src="${country.flags.svg}" alt="${country.name.common} flag">
    <div class="card-content">
        <h3 class="section-common--title">${country.name.common}</h3>
        <p><b>Population : </b>${country.population.toLocaleString('en-IN')}</p>
        <p><b>Region : </b>${country.region}</p>
        <p><b>Capital : </b>${country.capital}</p>
    </div>
`
countryCard.innerHTML=cardHTML;
countryContainer.append(countryCard);
    })  
}

searchInput.addEventListener('input',(event)=>{
    const filterCountries=allCountriesData.filter((country)=>country.name.common.toLowerCase().includes(event.target.value.toLowerCase()));
    randerCountries(filterCountries)
})