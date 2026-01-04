import React from 'react';
  
  const Products = () =>  {
	return (
	  <div>
	  </div>
	);
  }
  
  export default Products;
  export const products = [
    {
        id: 1,
        name: 'Handmade Clay Pot',
        description: 'Beautiful handcrafted clay pot with traditional designs. Perfect for home decor or planting small indoor plants. Made with high-quality clay and fired at high temperatures for durability.',
        price: 1200,
        originalPrice: 1500,
        category: 'Pottery',
        artist: 'Rahul Sharma',
        rating: 4.8,
        reviews: 124,
        location: 'Jaipur, Rajasthan',
        inStock: true,
        isNew: true,
        image: 'https://images.pexels.com/photos/8063826/pexels-photo-8063826.jpeg',
        specifications: {
            Material: 'Natural Clay',
            Dimensions: '10" x 8" x 8"',
            Weight: '1.2 kg',
            Color: 'Terracotta Red'
        }
    },
    {
        id: 2,
        name: 'Wooden Sculpture',
        description: 'Intricately carved wooden sculpture of Lord Ganesha. A masterpiece of craftsmanship, carved from a single block of seasoned teak wood. Ideal for your prayer room or as a prestigious gift.',
        price: 2500,
        category: 'Woodwork',
        artist: 'Priya Patel',
        rating: 4.9,
        reviews: 89,
        location: 'Chennai, Tamil Nadu',
        inStock: true,
        image: 'https://images.pexels.com/photos/31930137/pexels-photo-31930137.jpeg',
        specifications: {
            Material: 'Teak Wood',
            Dimensions: '12" x 6" x 4"',
            Weight: '0.8 kg',
            Finish: 'Matte Varnish'
        }
    },
    {
        id: 3,
        name: 'Handwoven Shawl',
        description: 'Pure wool handwoven shawl with traditional patterns. Soft, warm, and elegant. Woven by skilled artisans using age-old techniques passed down through generations.',
        price: 1800,
        category: 'Textile',
        artist: 'Anita Desai',
        rating: 4.7,
        reviews: 64,
        location: 'Kolkata, West Bengal',
        inStock: true,
        isNew: true,
        image: 'https://images.pexels.com/photos/34734749/pexels-photo-34734749.jpeg',
        specifications: {
            Material: 'Merino Wool',
            Size: '2m x 1m',
            Pattern: 'Paisley',
            Care: 'Dry Clean Only'
        }
    },
    {
        id: 4,
        name: 'Brass Diya Set',
        description: 'Set of 5 handmade brass diyas for home decoration. Add a touch of divinity and light to your home with these exquisitely crafted brass lamps.',
        price: 900,
        category: 'Metalwork',
        artist: 'Vikram Singh',
        rating: 4.6,
        reviews: 42,
        location: 'Delhi',
        inStock: false,
        image: 'https://www.bing.com/th/id/OIP.85WSggWY_Li-8SPhspl70AHaEd?w=252&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.2&pid=3.1&rm=2',
        specifications: {
            Material: 'Solid Brass',
            Set: '5 Pieces',
            Weight: '200g each',
            Origin: 'Moradabad'
        }
    },
    {
        id: 5,
        name: 'Bamboo Basket',
        description: 'Eco-friendly bamboo basket for storage and decoration. Sturdy, lightweight, and versatile. Use it for fruits, laundry, or as a planter cover.',
        price: 600,
        category: 'Bamboo',
        artist: 'Meena Kumari',
        rating: 4.5,
        reviews: 31,
        location: 'Guwahati, Assam',
        inStock: true,
        image: 'https://www.bing.com/th/id/OIP.kHelolBLNrq_S76hHZtdGAHaHa?w=196&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.2&pid=3.1&rm=2',
        specifications: {
            Material: 'Natural Bamboo',
            Dimensions: '12" Diameter',
            Weave: 'Basket Weave',
            Color: 'Natural Beige'
        }
    },
    {
        id: 6,
        name: 'Terracotta Jewelry',
        description: 'Handmade terracotta necklace and earring set. Vibrant, earthy, and unique. Hand-painted with organic colors and baked to perfection.',
        price: 750,
        originalPrice: 900,
        category: 'Jewelry',
        artist: 'Sunita Reddy',
        rating: 4.8,
        reviews: 76,
        location: 'Hyderabad, Telangana',
        inStock: true,
        isNew: true,
        image: 'https://i.etsystatic.com/6673634/c/1735/1735/158/224/il/f089f5/6688187019/il_600x600.6688187019_tbwg.jpg',
        specifications: {
            Material: 'Terracotta Clay',
            Set: 'Necklace + Earrings',
            Paint: 'Acrylic',
            Weight: '50g'
        }
    },
];
