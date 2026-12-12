
let lastAnswer = "";

function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  const message = input.value.trim();

  if (!message) return;

  chatBox.innerHTML +=
    `<p><b>You:</b> ${escapeHTML(message)}</p>`;

  let answer = getAnswer(message);

  chatBox.innerHTML +=
    `<p><b>ATP AI:</b> ${escapeHTML(answer)}</p>`;

  lastAnswer = answer;
  input.value = "";

  chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function getAnswer(message) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! I am ATP AI. How can I help you today?";
  }

  if (text.includes("your name")) {
    return "My name is ATP AI, your personal AI assistant.";
  }

  if (text.includes("who made you")) {
    return "I was created as a personal AI assistant project.";
  }

  if (text.includes("how are you")) {
    return "I am doing great! How can I help you?";
  }

  return "I am ATP AI. I am still learning. Soon I will be able to answer more questions!";
}

function speakAnswer() {
  if (!lastAnswer) return;

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(lastAnswer);
  speech.lang = "en-US";
  speech.rate = 0.95;
  speech.pitch = 1.15;

  const voices = window.speechSynthesis.getVoices();

  const femaleVoice = voices.find(v =>
    /female|samantha|victoria|karen|zira/i.test(v.name)
  );

  if (femaleVoice) {
    speech.voice = femaleVoice;
  }

  window.speechSynthesis.speak(speech);
}
