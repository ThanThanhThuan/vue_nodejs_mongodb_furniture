import { reactive, computed } from 'vue';

const state = reactive({
    items: [] // <--- CHANGED: Initialize as empty array (remove the mock object)
});

export const useCart = () => {
    const addToCart = (product, quantity = 1, color = 'White') => {
        // We prioritize _id from MongoDB, fallback to id if needed
        const productId = product._id || product.id;

        // Check if item exists in cart
        const existingItem = state.items.find(item =>
            (item._id === productId || item.id === productId) && item.color === color
        );

        if (existingItem) {
            existingItem.quantity += parseInt(quantity);
        } else {
            state.items.push({
                ...product,
                product: productId, // Important: This sends the correct ID to the Order model
                quantity: parseInt(quantity),
                color
            });
        }
    };

    const removeFromCart = (index) => {
        state.items.splice(index, 1);
    };

    const updateQuantity = (index, newQty) => {
        state.items[index].quantity = parseInt(newQty);
    };

    const clearCart = () => {
        state.items.splice(0, state.items.length);
    };

    const subtotal = computed(() => {
        return state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    });

    const vat = computed(() => (subtotal.value * 0.05).toFixed(2));
    const total = computed(() => (subtotal.value + parseFloat(vat.value)).toFixed(2));

    return {
        items: state.items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        vat,
        total
    };
};