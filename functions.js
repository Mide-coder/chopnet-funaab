// ALL FUNCTIONS FOR CHOPNET FUNAAB

// 1. ADD RESTAURANT FUNCTION
function addRestaurant(restaurants, newRestaurant) {
    const highestId = restaurants.length > 0 
        ? Math.max(...restaurants.map(r => r.id)) 
        : 0;
    
    const newRestaurantWithId = {
        ...newRestaurant,
        id: highestId + 1,
        menu: newRestaurant.menu || []
    };
    
    return [...restaurants, newRestaurantWithId];
}

// 2. DELETE RESTAURANT FUNCTION
function deleteRestaurant(restaurants, restaurantId) {
    return restaurants.filter(r => r.id !== restaurantId);
}

// 3. WHATSAPP ORDER FUNCTION
function sendWhatsAppOrder(restaurant, cartItems, deliveryLocation) {
    let message = `Hello! I want to order from ${restaurant.name}:\n\n`;
    
    cartItems.forEach(item => {
        message += `${item.quantity}x ${item.name} (₦${item.price.toLocaleString()})\n`;
    });
    
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    message += `\nTotal: ₦${total.toLocaleString()}`;
    message += `\nDelivery Location: ${deliveryLocation}`;
    message += `\n\n*Order from Chopnet FUNAAB*`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${restaurant.whatsapp}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// 4. ADD TO CART FUNCTION
function addToCart(cart, item, restaurantId) {
    const existingItem = cart.find(i => i.id === item.id);
    
    if (existingItem) {
        return cart.map(cartItem =>
            cartItem.id === item.id
                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                : cartItem
        );
    } else {
        return [...cart, { ...item, quantity: 1, restaurantId }];
    }
}

// 5. REMOVE FROM CART FUNCTION
function removeFromCart(cart, itemId) {
    return cart.filter(item => item.id !== itemId);
}

// 6. UPDATE QUANTITY FUNCTION
function updateQuantity(cart, itemId, newQuantity) {
    if (newQuantity < 1) {
        return removeFromCart(cart, itemId);
    }
    
    return cart.map(item =>
        item.id === itemId
            ? { ...item, quantity: newQuantity }
            : item
    );
}

// 7. CALCULATE TOTAL PRICE
function calculateTotal(cart) {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Export all functions
window.ChopnetFunctions = {
    addRestaurant,
    deleteRestaurant,
    sendWhatsAppOrder,
    addToCart,
    removeFromCart,
    updateQuantity,
    calculateTotal
};