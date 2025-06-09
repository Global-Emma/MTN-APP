import { buyAgain, airtimeInput, loadFromStorageTwo } from "./buy-again.js";
import { getBundles } from "./bundles.js";

const dataButton = document.querySelector('.js-data-body')
const airtimeButton = document.querySelector('.js-airtime')
const balanceButton = document.querySelector('.js-balance')

const dataBodyHtml = document.querySelector('.data-body')
const airtimeBodyHtml = document.querySelector('.airtime-body');

dataButton.addEventListener('click', () => {
    dataBodyHtml.style.display = 'block'
    airtimeBodyHtml.style.display = 'none';
    dataButton.style.borderBottom = 'solid 2px yellow'
    airtimeButton.style.borderBottom = 'none'
    balanceButton.style.borderBottom = 'none'
});

airtimeButton.addEventListener('click', () => {
    dataBodyHtml.style.display = 'none';
    airtimeBodyHtml.style.display = 'block'
    dataButton.style.borderBottom = 'none'
    balanceButton.style.borderBottom = 'none'
    airtimeButton.style.borderBottom = 'solid 2px yellow'
})

balanceButton.addEventListener('click', () => {
    balanceButton.style.borderBottom = '2px solid yellow'
    dataBodyHtml.style.display = 'none';
    airtimeBodyHtml.style.display = 'none'
    dataButton.style.borderBottom = 'none'
    airtimeButton.style.borderBottom = 'none'
})

const bonus = document.querySelector('.js-bonus-quant')
    .innerHTML
    // Get the databundle
            let airOut = 0;
            for (let i = 0; i < buyAgain.length; i++){
                const buy = buyAgain[i]
                const buyAgainProductId = buy.productId;
            
                const buyBundle = getBundles(buyAgainProductId);
                airOut += buyBundle.price
            }

        // Differentiate GB from MB
            
            let ht = ''
            if (airOut >= 1000) {
                ht = 'GB'
            } else{ht = 'MB'}

            if (ht === 'GB') {
                airOut = (airOut/ 1000).toFixed(2)
            }

            let dataHTML = `${airOut} ${ht}`
            let dataHtmlTotal = `${Number(airOut) + Number(bonus) } ${ht}`


document.querySelector('.data-amt') 
    .innerHTML = `${dataHTML}<span>left</span>`

document.querySelector('.js-data') 
    .innerHTML = `Data-Balance: ${dataHTML}`;

    
document.querySelector('.js-data-tot')
    .innerHTML = `Total: <span>${dataHtmlTotal }</span>`
    
// making the airtime interactive
    loadFromStorageTwo();
    console.log(airtimeInput);

    document.querySelector('.air-bal')
        .innerHTML = `&#8358;${airtimeInput}`
