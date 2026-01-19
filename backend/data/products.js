const products = [
    {
        name: 'Modern Chair A',
        price: 120,
        type: 'Furniture',
        onSale: false,
        description: 'Mattis aliquam faucibus purus in massa tempor nec feugiat nisl.',
        colors: ['White', 'Black', 'Green', 'Blue'],
        image: 'https://placehold.co/320x335?text=Chair+A',
        images: ['https://placehold.co/500x500?text=Chair+Main', 'https://placehold.co/500x500?text=Chair+Side']
    },
    {
        name: 'Comfort Sofa',
        price: 450,
        type: 'Furniture',
        onSale: true,
        description: 'Justo donec enim diam vulputate ut pharetra. Tempus egestas sed sed risus.',
        colors: ['Grey', 'Blue'],
        image: 'https://placehold.co/320x335?text=Sofa',
        images: ['https://placehold.co/500x500?text=Sofa+Main', 'https://placehold.co/500x500?text=Sofa+Detail']
    },
    {
        name: 'Wooden Table',
        price: 299,
        type: 'Furniture',
        onSale: false,
        description: 'Feugiat sed lectus vestibulum mattis. Tristique nulla aliquet enim tortor.',
        colors: ['Wood'],
        image: 'https://placehold.co/320x335?text=Table',
        images: ['https://placehold.co/500x500?text=Table+Main']
    },
    {
        name: 'Ceramic Vase',
        price: 45,
        type: 'Vases',
        onSale: false,
        description: 'Habitant morbi tristique senectus et. Facilisi nullam vehicula ipsum.',
        colors: ['White', 'Terra Cotta'],
        image: 'https://placehold.co/320x335?text=Vase',
        images: ['https://placehold.co/500x500?text=Vase+Main']
    },
    {
        name: 'Floor Lamp',
        price: 85,
        type: 'Accessories',
        onSale: true,
        description: 'Great lighting for any room.',
        colors: ['Black', 'Gold'],
        image: 'https://placehold.co/320x335?text=Lamp',
        images: ['https://placehold.co/500x500?text=Lamp+Main']
    },
    {
        name: 'Wall Mirror',
        price: 150,
        type: 'Accessories',
        onSale: false,
        description: 'Reflects light and opens up the room.',
        colors: ['Silver'],
        image: 'https://placehold.co/320x335?text=Mirror',
        images: ['https://placehold.co/500x500?text=Mirror+Main']
    },
    {
        name: 'Glass Vase',
        price: 30,
        type: 'Vases',
        onSale: false,
        description: 'Simple and elegant.',
        colors: ['Clear'],
        image: 'https://placehold.co/320x335?text=Glass+Vase',
        images: ['https://placehold.co/500x500?text=Glass+Main']
    },
    {
        name: 'Lounge Chair',
        price: 220,
        type: 'Furniture',
        onSale: false,
        description: 'Relax in style.',
        colors: ['Red', 'Black'],
        image: 'https://placehold.co/320x335?text=Lounge',
        images: ['https://placehold.co/500x500?text=Lounge+Main']
    }
];

module.exports = products;