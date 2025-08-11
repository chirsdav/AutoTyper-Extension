document.getElementById('startButton').addEventListener('click', () => {
    const text = document.getElementById('textToType').value;
    if (text) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: typeText,
          args: [text]
        });
      });
    }
  });
  
  function typeText(text) {
    const activeElement = document.activeElement;
    if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable)) {
      let i = 0;
      function type() {
        if (i < text.length) {
          activeElement.value += text.charAt(i);
          i++;
          setTimeout(type, Math.random() * 300 + 50); // Simulates human-like typing speed
        }
      }
      type();
    }
  }