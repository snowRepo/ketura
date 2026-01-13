export const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'soup', label: 'Soup Meals' },
    { id: 'rice', label: 'Rice Meals' },
    { id: 'others', label: 'Others' },
]

export const POPULAR_ITEMS = [
    {
        id: 1,
        title: 'Double Cheeseburger',
        description: 'Two beef patties, cheddar, lettuce, tomato, house sauce.',
        price: 12.99,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
        category: 'others',
        rating: 4.8
    },
    {
        id: 2,
        title: 'Margherita Pizza',
        description: 'San Marzano tomato sauce, fresh mozzarella, basil.',
        price: 14.50,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
        category: 'others',
        rating: 4.6
    },
    {
        id: 3,
        title: 'Rainbow Roll',
        description: 'Crab, avocado, cucumber, topped with tuna, salmon, yellowtail.',
        price: 16.00,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
        category: 'rice',
        rating: 4.9
    },
    {
        id: 4,
        title: 'Caesar Salad',
        description: 'Romaine hearts, shaved parmesan, croutons, caesar dressing.',
        price: 10.50,
        image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80',
        category: 'others',
        rating: 4.5
    },
]

export const CONTACT_INFO = {
    phone: '+2348000000000', // Placeholder Nigerian number
    whatsapp: '2348000000000',
    messageTemplate: (item, qty, total) =>
        `Hello Ketura Kitchen! I'd like to order:\n\n*${qty}x ${item}*\nTotal: *$${total.toFixed(2)}*\n\nPlease let me know the next steps for payment and delivery.`
}
