let cartCount = 0;
function addToCart(itemName) {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
	const notification = document.getElementById('notification');
    notification.innerText = `${itemName} Added to Cart!`;
    notification.classList.add('show');
    notification.style.display = 'block';
	
setTimeout(() => {
        notification.classList.remove('show');
        notification.style.display = 'none';
    }, 2000);
}

function searchFood() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const foodCards = document.querySelectorAll('.food-card');
foodCards.forEach(card => {
       const title = card.querySelector('h3').innerText.toLowerCase();
        if (title.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none"; 
        }
    });
}


function scrollToMenu() {
    const menuSection = document.getElementById('menu');
    menuSection.scrollIntoView({ behavior: 'smooth' });
}