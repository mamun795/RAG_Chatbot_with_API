import { toggleChat } from './toggleChat.js';
import { makeDraggable } from './dragChat.js';
import { setupSendMessage } from './sendMessage.js';
import { setupURLUpload } from './urlUpload.js';

const launcher = document.getElementById('chatbot-launcher');
const chatbot = document.getElementById('chatbot');
const sendBtn = document.getElementById('send-btn');
const msgInput = document.getElementById('msg-input');
const chatBody = document.getElementById('chat-body');
const typing = document.getElementById('typing');
const introText = document.getElementById('intro-text');
const uploadBtn = document.getElementById('upload-url-btn');
const urlInput = document.getElementById('url-input');
const urlSection = document.getElementById('url-section');
const newUrlBtn = document.getElementById('new-url-btn');
const header = document.getElementById('chat-header');

// Initialize all features
toggleChat(launcher, chatbot);
makeDraggable(chatbot, header);
setupSendMessage(msgInput, sendBtn, chatBody, typing, introText);
setupURLUpload(uploadBtn, urlInput, urlSection, newUrlBtn, msgInput, sendBtn, chatBody, typing, introText);
