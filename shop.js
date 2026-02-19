const items = [
    { id: 1, name: 'Health Potion', price: 50, icon: '❤️', desc: 'Restores 50 HP' },
    { id: 2, name: 'Energy Drink', price: 30, icon: '⚡', desc: 'Boosts speed by 10%' },
    { id: 3, name: 'Iron Sword', price: 150, icon: '⚔️', desc: 'Basic melee weapon' },
    { id: 4, name: 'Laser Pistol', price: 500, icon: '🔫', desc: 'Ranged energy weapon' },
    { id: 5, name: 'Combat Armor', price: 300, icon: '🛡️', desc: 'Reduces damage taken' }
];

let userGold = 1000; // Starting gold for demo

document.addEventListener('DOMContentLoaded', () => {
    const itemsGrid = document.getElementById('itemsGrid');
    const userGoldDisplay = document.getElementById('userGold');
    const messageBox = document.getElementById('messageBox');

    function updateGoldDisplay() {
        userGoldDisplay.textContent = `Gold: ${userGold}`;
    }

    function showMessage(msg, type) {
        messageBox.textContent = msg;
        messageBox.className = `message-box ${type}`;
        messageBox.classList.remove('hidden');

        setTimeout(() => {
            messageBox.classList.add('hidden');
        }, 2000);
    }

    items.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <span class="item-icon">${item.icon}</span>
            <span class="item-name">${item.name}</span>
            <div class="item-desc">${item.desc}</div>
            <span class="item-price">${item.price} G</span>
            <button class="btn primary small" onclick="buyItem(${item.id})">Buy</button>
        `;
        itemsGrid.appendChild(itemCard);
    });

    window.buyItem = (itemId) => {
        const item = items.find(i => i.id === itemId);
        if (userGold >= item.price) {
            userGold -= item.price;
            updateGoldDisplay();
            showMessage(`Purchased ${item.name}!`, 'success');
        } else {
            showMessage('Not enough gold!', 'error');
        }
    };

    document.getElementById('backBtn').addEventListener('click', () => {
        window.location.href = 'main_menu.html';
    });

    updateGoldDisplay();
});
