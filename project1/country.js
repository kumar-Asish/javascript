const countryName= new URLSearchParams(location.search).get('name');
const flagImage=document.querySelector(".country-details img");
const countryHeading=document.querySelector(".country-details h1");
const nativeName=document.querySelector(".native-name");
const population=document.querySelector(".population");
const region=document.querySelector(".region");
const subRegion=document.querySelector(".sub-region");
const capital=document.querySelector(".capital");
const topLevelDomain=document.querySelector(".top-level-domain");
const currencies=document.querySelector(".currencies");
const languages=document.querySelector(".languages");
const borderCountries=document.querySelector(".border-countries")

fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
.then((res)=>res.json())
.then(([country])=>{
    console.log(country);
    flagImage.src=country.flags.svg;
    countryHeading.innerHTML=country.name.common;
    if(country.name.nativeName)
    {
        nativeName.innerText=Object.values(country.name.nativeName)[0].common;
    }
    else
    {
        nativeName.innerHTML=country.name.common;
    }
    population.innerHTML=country.population.toLocaleString('en-IN');
    region.innerHTML=country.region;
    if(country.subregion)
    {
    subRegion.innerHTML=country.subregion;
    }
    if(country.capital)
    {
    capital.innerHTML=country.capital?.[0];

    }
    topLevelDomain.innerHTML=country.tld.join(' , ')
    if(country.currencies)
    {
        currencies.innerText=(Object.values(country.currencies).map((currency)=>currency.name).join(' , '))
    }
    
    if(country.languages)
    {
        languages.innerText=Object.values(country.languages).join(' , ')
    }

    console.log(country);
    if (country.borders) {
      
      country.borders.forEach((border) => {
        fetch(`https://restcountries.com/v3.1/alpha/${border}`)
          .then((res) => res.json())
          .then(([borderCountry]) => {
            // console.log(borderCountry)
            const borderCountryTag = document.createElement('a')
            borderCountryTag.innerText = borderCountry.name.common
            borderCountryTag.href = `country.html?name=${borderCountry.name.common}`
            borderCountries.append(borderCountryTag)
          })
      })
    }
})



const darkBtn=document.querySelector('.dark-mode');
const modeText=document.querySelector('span');
const icon=document.querySelector('i');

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
