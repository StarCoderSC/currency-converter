const currencyFirstEl = document.getElementById('currency-first');

const worthFirstEl = document.getElementById('worth-first');

const currencySecondEl = document.getElementById('currency-second');

const worthSecondEl = document.getElementById('worth-second');

const exchangeRateEl = document.getElementById('exchange-rate');

updateRate();

currencyFirstEl.addEventListener('change', updateRate);

currencySecondEl.addEventListener('change', updateRate);

worthFirstEl.addEventListener('input', updateRate);

async function updateRate() {
  fetch(`https://v6.exchangerate-api.com/v6/APIKey/latest/${currencyFirstEl.value}`)
    .then((res) => res.json())
    .then((data) => {

      const rate = data.conversion_rates[currencySecondEl.value];
      console.log(rate);
      exchangeRateEl.innerText = `${worthFirstEl.value} ${currencyFirstEl.value} = ${(worthFirstEl.value * rate).toFixed(2) + " " + currencySecondEl.value}`;

      worthSecondEl.value = (worthFirstEl.value * rate).toFixed(2);
    })
}

