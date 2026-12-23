
const $ = id => document.getElementById(id);
const input = $("userInput");
const messages = $("messages");

let chats = JSON.parse(localStorage.getItem("novaChats")) || [];
let current = [];
let codeMode = false;

function addMessage(sender, text) {
    const div = document.createElement("div");
    div.className = "message " + sender;

    const p = document.createElement("p");
    p.textContent = (sender === "user" ? "You: " : "Nova AI: ") + text;

    div.appendChild(p);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function save() {
    if (!current.length) return;

    const chat = {
        id: current.id || Date.now(),
        title: current[0].text.slice(0, 25),
        messages: current
    };

    current.id = chat.id;
    chats = [chat, ...chats.filter(c => c.id !== chat.id)];

    localStorage.setItem("novaChats", JSON.stringify(chats));
    showHistory();
}

function showHistory() {
    $("history").innerHTML = "";
    $("chatCount").textContent = chats.length;

    chats.forEach(chat => {
        const btn = document.createElement("button");
        btn.className = "nav-item";
        btn.textContent = "💬 " + chat.title;

        btn.onclick = () => {
            current = [...chat.messages];
            current.id = chat.id;
            messages.innerHTML = "";
            document.querySelector(".welcome").style.display = "none";
            current.forEach(m => addMessage(m.sender, m.text));
        };

        $("history").appendChild(btn);
    });
}

function send() {
    const text = input.value.trim();
    if (!text) return;

    document.querySelector(".welcome").style.display = "none";

    addMessage("user", text);
    current.push({sender: "user", text});
    input.value = "";

    setTimeout(() => {
        let answer = "I'm Nova AI demo. Connect an AI API for real intelligent answers!";

        if (/hello|hi|hey/i.test(text))
            answer = "Hey! Welcome to Nova AI! 🚀";
        else if (/html/i.test(text))
            answer = "HTML creates website structure.";
        else if (/css/i.test(text))
            answer = "CSS makes websites beautiful.";
        else if (/javascript/i.test(text))
            answer = "JavaScript makes websites interactive.";
        else if (codeMode)
            answer = "Let's work on your coding problem! 💻";

        addMessage("bot", answer);
        current.push({sender: "bot", text: answer});
        save();
    }, 500);
}

$("sendBtn").onclick = send;

input.onkeydown = e => {
    if (e.key === "Enter") send();
};

$("newChat").onclick = () => {
    current = [];
    messages.innerHTML = "";
    document.querySelector(".welcome").style.display = "block";
};

$("themeToggle").onclick = () => {
    document.body.classList.toggle("light-mode");
    const light = document.body.classList.contains("light-mode");
    $("themeIcon").textContent = light ? "☾" : "☀";
    $("themeText").textContent = light ? "Dark Mode" : "Light Mode";
};

$("codeMode").onclick = () => {
    codeMode = !codeMode;
    input.placeholder = codeMode ? "Ask about coding..." : "Message Nova AI...";
};

document.querySelectorAll(".card").forEach(card => {
    card.onclick = () => {
        input.value = card.querySelector("h3").textContent;
        send();
    };
});

showHistory();
console.log("Nova AI loaded successfully!");
