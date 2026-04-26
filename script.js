alert("JS Loaded");

// Protect index
if (window.location.pathname.includes("index.html")) {
    if (!localStorage.getItem("loggedIn")) {
        window.location.href = "login.html";
    }
}

// Signup
function signup() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const disability = document.getElementById("disability").value;

    if (!name || !email || !password || !disability) {
        alert("Please fill all fields");
        return;
    }

    fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password, disability })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("msg").innerText = data.message;
    })
    .catch(err => {
        console.error(err);
        alert("Signup failed");
    });
}

// Login
function login() {
    fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            email: loginEmail.value,
            password: loginPassword.value
        })
    })
    .then(res => res.json())
    .then(data => {
        loginMsg.innerText = data.message;

        if (data.status === "success") {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("disability", data.disability);
            window.location.href = "index.html";
        }
    });
}

// Logout
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// Speech to Text
function startListening() {
    const rec = new webkitSpeechRecognition();
    rec.start();
    rec.onresult = e => speechOutput.innerText = e.results[0][0].transcript;
}

// Text to Speech
function speakText() {
    speechSynthesis.speak(new SpeechSynthesisUtterance(textInput.value));
}

// Voice Navigation
function startVoiceNavigation() {
    const rec = new webkitSpeechRecognition();
    rec.start();
    speak("Camera is active. Say your destination.");

    rec.onresult = e => {
        const text = e.results[0][0].transcript;
        voiceText.innerText = text;

        window.open(`https://www.google.com/maps/dir/?api=1&destination=${text}`);
    };
}

// Navigate
function navigateToPlace() {
    navigator.geolocation.getCurrentPosition(pos => {
        window.open(`https://www.google.com/maps/dir/?api=1&origin=${pos.coords.latitude},${pos.coords.longitude}&destination=hospital`);
    });
}

// Alert
function sendAlert() {
    fetch("http://127.0.0.1:5000/alert", {method:"POST"})
    .then(res=>res.json())
    .then(data=>alertStatus.innerText=data.message);
}

// Feature control
window.onload = () => {
    const d = localStorage.getItem("disability");

    hearingFeature.style.display="none";
    visionFeature.style.display="none";
    speechFeature.style.display="none";

    if (d==="hearing") hearingFeature.style.display="block";
    if (d==="vision") visionFeature.style.display="block";
    if (d==="speech") speechFeature.style.display="block";
};
function openCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        const video = document.getElementById("camera");
        video.srcObject = stream;
    })
    .catch(err => {
        alert("Camera access denied");
        console.error(err);
    });
}
function goToPage(page) {
    window.location.href = page;
}
function go(page) {
    window.location.href = page;
}

function toggleOption(element, type) {
    element.classList.toggle("active");

    if (type === "largeText") {
        document.body.classList.toggle("large-text");
    }

    if (type === "highContrast") {
        document.body.classList.toggle("high-contrast");
    }

    if (type === "reduceMotion") {
        document.body.classList.toggle("reduce-motion");
    }
}
