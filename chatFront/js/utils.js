export function appendMessage(sender, text, chatBody, typing) {
    const div = document.createElement('div');
    div.className = sender==='user'?'message user-msg':'message bot-msg';
    div.textContent = text;
    chatBody.insertBefore(div, typing);
    chatBody.scrollTop = chatBody.scrollHeight;
}

export function scrollToBottom(chatBody) {
    chatBody.scrollTop = chatBody.scrollHeight;
}
