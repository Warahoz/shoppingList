let shoppingList = JSON.parse(localStorage.getItem('myList')) || [];

const itemInput = document.getElementById('itemName');
const priceInput = document.getElementById('itemPrice');
const listContainer = document.getElementById('shoppingListContainer');
const totalDisplay = document.getElementById('totalPrice');
const itemCountDisplay = document.getElementById('itemCount');

function saveAndRender() {
    localStorage.setItem('myList', JSON.stringify(shoppingList));

    listContainer.innerHTML = shoppingList.map((item, index) => `
        <div class="item-row">
            <div class="item-info">
                <input 
                    type="checkbox" 
                    ${item.purchased ? 'checked' : ''} 
                    onclick="toggleBought(${index})"
                >
                <span class="${item.purchased ? 'bought' : ''}">
                    ${item.name} - $${item.price.toFixed(2)}
                </span>
            </div>
            <button onclick="removeItem(${index})">Remove</button>
        </div>      
    `).join('');

    const total = shoppingList.reduce((sum, item) => sum + item.price, 0);

    if (totalDisplay) totalDisplay.innerText = total.toFixed(2);
    if (itemCountDisplay) itemCountDisplay.innerText = shoppingList.length;
}

const clearBtn = document.getElementById('clearBtn');

function clearList() {
    
    if (confirm("Are you sure you want to clear the entire list?")) {
        shoppingList = []; 
        saveAndRender();   
    }
}

clearBtn.addEventListener('click', clearList);

function addItem() {
    const name = itemInput.value.trim();
    const price = parseFloat(priceInput.value) || 0;

    if (name === "") return;

    const newItem = {
        name: name,
        price: price,
        purchased: false
    };

    shoppingList.push(newItem);
    saveAndRender();

    itemInput.value = '';
    priceInput.value = '';
}

window.removeItem = function(index) {
    shoppingList.splice(index, 1);
    saveAndRender();
};

window.toggleBought = function(index) {
    shoppingList[index].purchased = !shoppingList[index].purchased;
    saveAndRender();
};

document.getElementById('addBtn').addEventListener('click', addItem);

saveAndRender();