# Send_chatgpt (chrome extensions)

## 🧠 Overview

This Chrome extension allows you to send selected text from any webpage to ChatGPT via a background tab.

### How it works:

1. User selects text on a webpage.  
2. Right-click → choose "Open selected text in ChatGPT".  
3. The extension opens a new tab in the background with the URL:  
   `https://chat.openai.com/?q=SELECTED_TEXT`  
4. Your current tab remains focused, so your workflow is not interrupted.  
5. (Future/optional) ChatGPT could read the `?q=` query from the URL and automatically populate the input field using a content script.

> ⚠️ Note: ChatGPT must be logged in for this extension to work. If you are not logged in, the page will not process the query.

---

## 💬 Usage Flow

1. Select text on any webpage.  
2. Right-click → select "Open selected text in ChatGPT".  
3. A background tab opens with ChatGPT and the selected text passed as a URL query parameter (`?q=SELECTED_TEXT`).  
4. The original tab remains active.

---

## ⚙️ Installation

1. Open Chrome and go to `chrome://extensions/`.  
2. Enable **Developer mode**.  
3. Click **Load unpacked**.  
4. Select the folder containing this extension.  
5. The extension is now installed and ready to use.
