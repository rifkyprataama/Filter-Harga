// Fungsi mengambil data dari Backend
async function getProducts() {
    const minInput = document.getElementById('minPrice').value;
    const maxInput = document.getElementById('maxPrice').value;
    const container = document.getElementById('productContainer');

    let url = 'http://localhost:3000/api/products?';
    
    if (minInput) url += `min_price=${minInput}&`;
    if (maxInput) url += `max_price=${maxInput}`;

    try {
        // Tampilkan loading saat menunggu
        container.innerHTML = '<div class="loading">⏳ Sedang mengambil data...</div>';

        // 3. Request ke Server
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Gagal terhubung ke server');
        }

        const result = await response.json();
        const products = result.data; // Mengambil array data dari backend

        // Kosongkan container
        container.innerHTML = '';

        // Cek jika data kosong
        if (products.length === 0) {
            container.innerHTML = '<div class="error">Produk tidak ditemukan di rentang harga ini.</div>';
            return;
        }

        // 4. Render HTML
        products.forEach(product => {
            // Format Rupiah
            const hargaRupiah = new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
            }).format(product.price);

            const imagePath = `images/${product.Image}`; 

            const cardHTML = `
                <div class="card">
                    <div class="card-img-wrapper">
                        <!-- Error handling: jika gambar tidak ada, pakai placeholder -->
                        <img src="${imagePath}" 
                            alt="${product.name}" 
                            class="card-img" 
                            onerror="this.onerror=null; this.src='https://placehold.co/400?text=No+Image'">
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">${product.name}</h3>
                        <p class="card-price">${hargaRupiah}</p>
                    </div>
                </div>
            `;
            
            container.innerHTML += cardHTML;
        });

    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = `
            <div class="error">
                <h3>Terjadi Kesalahan</h3>
                <p>Pastikan file <b>server.js</b> sudah dijalankan!</p>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', getProducts);