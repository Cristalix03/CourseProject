
document.addEventListener('DOMContentLoaded', () => {
    const itemList = document.getElementById('item-list');
    const favoritesList = document.getElementById('favorites-list');

    // Load favorites from localStorage on page load
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    renderFavorites();

    // Event listener for adding items to favorites
    itemList.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            const itemName = event.target.dataset.item;
            if (!favorites.includes(itemName)) {
                favorites.push(itemName);
                localStorage.setItem('favorites', JSON.stringify(favorites));
                renderFavorites();
            }
        }
    });

    // Function to render the favorites list
    function renderFavorites() {
        favoritesList.innerHTML = ''; // Clear existing list
        if (favorites.length === 0) {
            favoritesList.innerHTML = '<li>No favorites added yet.</li>';
            return;
        }
        favorites.forEach(item => {
            const listItem = document.createElement('li');
            listItem.textContent = item;
            const removeButton = document.createElement('button');
            removeButton.textContent = 'Remove';
            removeButton.dataset.item = item;
            listItem.appendChild(removeButton);
            favoritesList.appendChild(listItem);
        });
    }

    // Event listener for removing items from favorites
    favoritesList.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            const itemName = event.target.dataset.item;
            favorites = favorites.filter(fav => fav !== itemName);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            renderFavorites();
        }
    });
});