document.addEventListener("DOMContentLoaded", () => {
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "OPEN_POPUP") {
      document.getElementById("inputText").value = msg.text;
    }
  });
});

document.getElementById("checkBtn").addEventListener("click", () => {
  let text = document.getElementById("inputText").value;
  let corrected = simpleGrammarFix(text);
  document.getElementById("outputText").value = corrected;
});

// Basic grammar correction (you can improve later)
function simpleGrammarFix(text) {
  let corrected = text.trim();

  // Capitalize first letter
  corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);

  // Ensure punctuation
  if (!/[.!?]$/.test(corrected)) {
    corrected += ".";
  }

  // Fix double spaces
  corrected = corrected.replace(/\s+/g, " ");

  return corrected;
}
