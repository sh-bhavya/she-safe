document.getElementById("alertButton").addEventListener("click", function() {
    alert("Emergency Alert Sent!");
});

document.getElementById("shareLocationButton").addEventListener("click", function() {
    // Create the pop-up modal
    let modal = document.createElement("div");
    modal.classList.add("modal-overlay");
    modal.innerHTML = `
        <div class="modal-content">
            <h2 class="text-lg font-bold mb-2">Share Live Location</h2>
            <label class="block text-sm mb-1">Send to:</label>
            <input type="text" id="contactInput" class="w-full border p-2 rounded mb-2" placeholder="Enter name or phone number">
            
            <label class="block text-sm mb-1">Reason for Sharing:</label>
            <textarea id="messageInput" class="w-full border p-2 rounded mb-2" placeholder="E.g., I feel unsafe, track me!"></textarea>
            
            <div class="flex justify-end space-x-2">
                <button id="cancelBtn" class="bg-gray-400 px-4 py-2 rounded text-white">Cancel</button>
                <button id="sendBtn" class="bg-blue-600 px-4 py-2 rounded text-white">Send</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Close modal on cancel
    document.getElementById("cancelBtn").addEventListener("click", function() {
        modal.remove();
    });

    // Send location when clicked
    document.getElementById("sendBtn").addEventListener("click", function() {
        let contact = document.getElementById("contactInput").value;
        let message = document.getElementById("messageInput").value;

        if (!contact || !message) {
            alert("Please enter both contact and reason.");
            return;
        }

        alert(`Live Location shared with ${contact}\nReason: ${message}`);
        modal.remove();
    });
});

