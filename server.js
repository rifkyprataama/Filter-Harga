const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');

app.use(cors());
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'images')));

// data produk
const products = [
    { id: 1, name: 'HP', price: 10000000, Image: "hp.jpg" },
    { id: 2, name: 'Laptop', price: 20000000, Image: "laptop.jpg" },
    { id: 3, name: 'Kamera', price: 30000000, Image: "kamera.jpg" },
    { id: 4, name: 'Tablet', price: 4000000, Image: "tablet.jpg" },
    { id: 5, name: 'Smartwatch', price: 3000000, Image: "smartwatch.jpg" },
    { id: 6, name: 'Mouse', price: 250000, Image: "mouse.jpg" },
    { id: 7, name: 'TWS', price: 500000, Image: "tws.jpg" },
    { id: 8, name: 'Kulkas', price: 7500000, Image: "kulkas.jpg" },
    { id: 9, name: 'Monitor', price: 15000000, Image: "monitor.jpg" },
    { id: 10, name: 'Printer', price: 2000000, Image: "printer.jpg" },
    { id: 11, name: 'TV', price: 1500000, Image: "tv.jpg" },
    { id: 12, name: 'Speaker', price: 800000, Image: "speaker.jpg" },
    { id: 13, name: 'Mesin Cuci', price: 6000000, Image: "mesincuci.jpg" },
    { id: 14, name: 'Kompor Listrik', price: 25000000, Image: "kompor.jpg" },
    { id: 15, name: 'Microwave', price: 7000000, Image: "microwave.jpg" },
    { id: 16, name: 'Proyektor', price: 1200000, Image: "proyektor.jpg" },
    { id: 17, name: 'Rice Cooker', price: 350000, Image: "ricecooker.jpg" },
    { id: 18, name: 'Flashdisk', price: 150000, Image: "flashdisk.jpg" },
    { id: 19, name: 'Harddisk Eksternal', price: 850000, Image: "eksternal.jpg" },
    { id: 20, name: 'Router', price: 400000, Image: "router.jpg" },
];

// controller get produk
app.get('/api/products', (req, res) => {
    const min_price = parseInt(req.query.min_price);
    const max_price = parseInt(req.query.max_price);

    let filteredProducts = products;

    // logika filter min
    if (!isNaN(min_price)) {
        filteredProducts = filteredProducts.filter(product => product.price >= min_price);
    }

    // logika filter max
    if (!isNaN(max_price)) {
        filteredProducts = filteredProducts.filter(product => product.price <= max_price);
    }

    // mengembalikan response
    res.json({
        status: "success",
        total: filteredProducts.length,
        data: filteredProducts
    });
});

// menjalankan server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});