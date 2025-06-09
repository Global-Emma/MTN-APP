export let buyAgain;

loadFromStorage()

if(!buyAgain) {
    buyAgain = [
        {
            productId: 'Betamix Bundle Mini'
        },
        {
            productId: '75MB Daily Plan'
        }
    ]
}

function saveToStorage() {
    localStorage.setItem('buyAgain', JSON.stringify(buyAgain))
}

function loadFromStorage() {
    buyAgain = JSON.parse(localStorage.getItem('buyAgain'))
}

export function addToBuy(productId) {
    let similarBuyAgain;
 
    buyAgain.forEach((buy) => {
        if (buy.productId === productId){
            similarBuyAgain = buy
        }
    })

    if(similarBuyAgain) {
        buyAgain.push({
            productId: productId
        })
    } else if(buyAgain.length >= 20) {
        console.log('then')
    } else {
        buyAgain.push({
            productId: productId
        })
    }

    saveToStorage();
    console.log(buyAgain);
}


function saveToStorageTwo() {
    localStorage.setItem('airtimeInput', JSON.stringify(airtimeInput))
}
export function loadFromStorageTwo() {
    airtimeInput = JSON.parse(localStorage.getItem('airtimeInput'))
}
loadFromStorageTwo
export let airtimeInput = 0;
if(!airtimeInput){
    airtimeInput = 0
}
export function collectAirtime() {
        const inputvalue = (document.querySelector('.js-input').value);
        airtimeInput += Number(inputvalue);
        document.querySelector('.js-input').value = 0
        console.log(airtimeInput);
        saveToStorageTwo()
        return airtimeInput;
}
