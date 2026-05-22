// Open Modal
function openModal(modalId) {
    document.getElementById(modalId).style.display = "flex";
}

// Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

// Audio Player
function playAudio(audioFile) {
    let audioPlayer = document.getElementById("audioPlayer");
    audioPlayer.src = audioFile;
    audioPlayer.play();
}

// Video Recording
let videoStream;

async function startVideo() {
    try {
        videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
        let videoElement = document.getElementById("videoElement");
        videoElement.srcObject = videoStream;
        openModal('videoModal');
    } catch (error) {
        alert("Camera access denied. Please allow camera permissions.");
    }
}

// Stop Video
function stopVideo() {
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
    }
    closeModal('videoModal');
}
