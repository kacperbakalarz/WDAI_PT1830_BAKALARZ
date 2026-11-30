let originalProducts = [];

const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const tableBody = document.getElementById('productsTableBody');

async function fetchProducts() {

        const response = await fetch('https://dummyjson.com/products');      
        const data = await response.json();
        originalProducts = data.products.slice(0, 30);

        renderTable(originalProducts);
}

function renderTable(products) {
    tableBody.innerHTML = '';

    products.forEach(product => {
        const row = document.createElement('tr');

        const imgCell = document.createElement('td');
        const img = document.createElement('img');
        img.src = product.thumbnail;
        imgCell.appendChild(img);

        const titleCell = document.createElement('td');
        titleCell.textContent = product.title;

        const descCell = document.createElement('td');
        descCell.textContent = product.description;

        row.appendChild(imgCell);
        row.appendChild(titleCell);
        row.appendChild(descCell);

        tableBody.appendChild(row);
    });
}

function updateTable() {
    const query = searchInput.value.toLowerCase().trim();
    const sortOrder = sortSelect.value;

    let filtered = originalProducts.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
    );

    if (sortOrder === 'asc') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === 'desc') {
        filtered.sort((a, b) => b.title.localeCompare(a.title));
    }

    renderTable(filtered);
}

searchInput.addEventListener('input', updateTable);
sortSelect.addEventListener('change', updateTable);

fetchProducts();