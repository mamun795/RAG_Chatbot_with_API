import { appendMessage, scrollToBottom } from './utils.js';

export function setupURLUpload(uploadBtn, urlInput, urlSection, newUrlBtn, msgInput, sendBtn, chatBody, typing, introText) {

    function handleUploadURL() {
        const url = urlInput.value.trim();
        if(!url) return alert('Enter a website URL first!');
        appendMessage('user', 'Uploaded website: ' + url, chatBody, typing);
        appendMessage('bot', '✅ URL processed successfully! You can chat now.', chatBody, typing);
        urlSection.style.display = 'none';
        newUrlBtn.style.display = 'block';
        introText.style.display='none';
        msgInput.disabled = false;
        // sendBtn.disabled = false;
        typing.style.display = 'none';
        scrollToBottom(chatBody);
    }

    function resetChatForNewURL() {
        const messages = chatBody.querySelectorAll('.message');
        messages.forEach(msg => msg.remove());
        introText.style.display = 'block';
        typing.style.display = 'none';
        urlSection.style.display = 'flex';
        urlInput.value = '';
        newUrlBtn.style.display = 'none';
        msgInput.disabled = true;
        sendBtn.disabled = true;
        msgInput.style.height = '36px';
        sendBtn.style.height = '36px';
        msgInput.style.overflowY = 'hidden';
        chatBody.scrollTop = 0;
    }

    uploadBtn.addEventListener('click', handleUploadURL);
    urlInput.addEventListener('keydown', e => {
        if(e.key==='Enter' && !e.shiftKey) { e.preventDefault(); handleUploadURL(); }
    });
    newUrlBtn.addEventListener('click', resetChatForNewURL);
}
