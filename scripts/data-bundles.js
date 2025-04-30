import {bundles} from './bundles.js'
import { addToBuy } from './buy-again.js';

let bundlesHtml = '';

bundles.forEach((bundle) => {
    bundlesHtml += `
                    <div class="bundles-flex">
                        <div class="bundles-offer">
                            <div class="offer-name">
                                <h3>${bundle.bundleName}</h3>
                                <p>${bundle.bundleSummary}</p>
                            </div>
                            <a href="#">i</a>
                        </div>
                        <div class="offer-price">
                            <div class="validity">
                                <p>Validity</p>
                                <h3>${bundle.validity}</h3>
                            </div>
                            <div class="price">
                                <p>Price</p>
                                <h3>N ${bundle.price}</h3>
                            </div>
                            <button class="buy-now" data-product-id="${bundle.bundleName}">Buy Now</button>
                        </div>
                    </div>
                    `
})

document.querySelector('.js-bundles')
    .innerHTML = bundlesHtml ;

const buyNow = document.querySelectorAll('.buy-now')

for (let i = 0; i < buyNow.length; i++){
    const buy = buyNow[i]
    buy.addEventListener('click', () => {
        const productId = buy.dataset.productId;
        console.log(productId)
        addToBuy(productId)
    })
}



