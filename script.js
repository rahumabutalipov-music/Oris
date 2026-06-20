// Бастапқы уақытша мәліметтер (Тест үшін)
let products = [
    { id: 1, name: "Таза жылқы еті (қазысымен)", category: "ет", price: "3400 тг/кг", location: "Қарағаш ауылы", phone: "77071234567" },
    { id: 2, name: "Үйдің сары майы мен қаймағы", category: "сүт", price: "4000 тг/кг", location: "Ақбұлақ ауылы", phone: "77059876543" }
];

// Қосымша іске қосылғанда өнімдерді шығару
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
});

// Өнімдерді экранға шығару функциясы
function renderProducts(data) {
    const container = document.getElementById("productsContainer");
    container.innerHTML = "";

    if(data.length === 0) {
        container.innerHTML = `<p class="text-center text-gray-500 my-8">Әзірге ештеңе жарияланбады...</p>`;
        return;
    }

    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "bg-gray-900 border border-gray-800 rounded-2xl p-4 flex flex-col justify-between shadow-md";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-bold text-lg text-white leading-tight">${item.name}</h3>
                    <span class="text-[10px] uppercase bg-gray-800 text-gray-400 px-2 py-0.5 rounded font-mono">${item.category}</span>
                </div>
                <p class="text-emerald-400 font-bold text-xl mb-1">${item.price}</p>
                <p class="text-xs text-gray-400 flex items-center gap-1 mb-4">
                    <i class="fa-solid fa-location-dot text-gray-500"></i> ${item.location}
                </p>
            </div>
            <a href="https://wa.me/${item.phone}?text=Сәлеметсіз бе! «Өріс» қосымшасынан сіздің хабарландыруыңызды көрдім: ${encodeURIComponent(item.name)}" target="_blank" class="w-full bg-emerald-600/10 hover:bg-emerald-600 border border-emerald-500/20 hover:border-transparent text-emerald-400 hover:text-white font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all text-sm cursor-pointer">
                <i class="fa-brands fa-whatsapp text-lg"></i> WhatsApp-пен жазу
            </a>
        `;
        container.appendChild(card);
    });
}

// Категория бойынша сүзгілеу (Фильтр)
function filterProducts(cat) {
    // Батырмалардың түсін өзгерту
    const buttons = document.querySelectorAll("header + div button");
    buttons.forEach(btn => {
        btn.classList.remove("bg-emerald-600", "text-white");
        btn.classList.add("bg-gray-800", "text-gray-300");
    });
    event.target.classList.remove("bg-gray-800", "text-gray-300");
    event.target.classList.add("bg-emerald-600", "text-white");

    if(cat === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === cat);
        renderProducts(filtered);
    }
}

// Экрандарды ауыстыру (Навигация)
function showPage(page) {
    document.getElementById("addPage").classList.add("hidden");
    document.getElementById("infoPage").classList.add("hidden");

    if (page === 'add') {
        document.getElementById("addPage").classList.remove("hidden");
    } else if (page === 'info') {
        document.getElementById("infoPage").classList.remove("hidden");
    }
}

// Жаңа хабарландыру қосу формасы
document.getElementById("productForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("pName").value;
    const category = document.getElementById("pCategory").value;
    const price = document.getElementById("pPrice").value;
    const location = document.getElementById("pLocation").value;
    let phone = document.getElementById("pPhone").value.replace(/\D/g, ''); // Тек сандарды қалдыру

    if (phone.startsWith('8')) {
        phone = '7' + phone.slice(1);
    }

    const newProduct = {
        id: products.length + 1,
        name,
        category,
        price,
        location,
        phone
    };

    products.unshift(newProduct); // Жаңа өнімді тізімнің ең басына қосу
    renderProducts(products);
    
    // Форманы тазалау және басты бетке қайту
    document.getElementById("productForm").reset();
    showPage('list');
});
