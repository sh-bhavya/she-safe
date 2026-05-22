const parents = [
    {
        name: "Peter Handy",
        role: "Father",
        mobile: "123-456-7890",
        address: "123 Main St, City, Country",
        office: "456 Office Rd, City, Country",
        image: "images.png"
    },
    {
        name: "Ed Ferrol",
        role: "Uncle",
        mobile: "234-567-8901",
        address: "234 Main St, City, Country",
        office: "567 Office Rd, City, Country",
        image: "images.png"
    },
    {
        name: "Arnie Benetchar",
        role: "Mother",
        mobile: "345-678-9012",
        address: "345 Main St, City, Country",
        office: "678 Office Rd, City, Country",
        image: "female-avatar.png"
    },
    {
        name: "Jessica Dawson",
        role: "Aunt",
        mobile: "456-789-0123",
        address: "456 Main St, City, Country",
        office: "789 Office Rd, City, Country",
        image: "female-avatar.png"
    }
];

function generateCards() {
    const root = document.getElementById("root");
    root.innerHTML = `
        <h1 class="text-4xl font-bold text-center text-pink-700 mb-10 animate-fadeIn">Parental Information</h1>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-slideUp">
            ${parents.map(parent => `
                <div class="card bg-white shadow-lg rounded-lg p-6 text-center border-2 border-pink-300">
                    <img src="${parent.image}" alt="${parent.name}" class="w-24 h-24 mx-auto mb-4 rounded-full object-cover">
                    <h2 class="text-xl font-semibold text-gray-900">${parent.name}</h2>
                    <p class="text-pink-600 font-semibold">Role: ${parent.role}</p>
                    <p class="text-gray-600">📞 ${parent.mobile}</p>
                    <p class="text-gray-600">🏠 ${parent.address}</p>
                    <p class="text-gray-600">🏢 ${parent.office}</p>
                </div>
            `).join("")}
        </div>
    `;
}

// Call function to render cards on page load
generateCards();
