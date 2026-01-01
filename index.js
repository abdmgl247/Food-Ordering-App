import {menuArray} from './data.js'
let customerOrder = []

const menuArrHtml = menuArray.map(function (item) {
    return ` <div class="item" id="item">
                <div class="item-info">
                <p class="item-graphic">${item.emoji}</p>
            <div class="item-details">
                <h1 class="item-title">${item.name}</h1>
                <p class="item-description">${item.ingredients}</p>
                <p class="item-price">$${item.price}</p>
            </div>
            </div>
                <button class="add-button" data-id="${item.id}" >+</button>
            </div>
                `
}).join('')

document.getElementById('item-container').innerHTML = menuArrHtml

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-button')) {
        handleAddItem(e.target.dataset.id)
    }
    else if (e.target.classList.contains('remove')) {
        // The data-index holds the position in the customerOrder array
        const indexToRemove = parseInt(e.target.dataset.index)
        handleRemoveItem(indexToRemove)
    }
})

function handleAddItem(itemId) {
    const targetItemObj = menuArray.find(item => item.id == itemId)
    if (targetItemObj) {
        customerOrder.push(targetItemObj)
        renderOrder()
    }
}

function handleRemoveItem(itemIndex) {
    // Remove one item at the specified index
    customerOrder.splice(itemIndex, 1) 
    renderOrder()
}


function renderOrder() {
    const checkoutContainer = document.getElementById('pre-checkout-cntnr')
    
    if (customerOrder.length === 0) {
        checkoutContainer.innerHTML = '' 
        return
    }

    const total = customerOrder.reduce((sum, item) => sum + item.price, 0)

    const itemsHtml = customerOrder.map(item => `
        <div class="your-items-cntnr">
        <div class="your-item-cntnr">
            <p class="your-item">${item.name}</p>
            <button class="remove" data-id="${item.id}">Remove</button>
        </div>
            <p class="your-item-price">$${item.price}</p>
        </div>
    `).join('') 

    const checkoutHtml = `
        <p class="your-order">Your Order</p>
            ${itemsHtml}
        <div class="your-total-cntnr">
            <p class="your-total">Total Price:</p>
            <p class="your-total-figure">$${total}</p>
        </div>
        <button class="co-btn">Complete Order</button>
    `
    checkoutContainer.innerHTML = checkoutHtml
}


