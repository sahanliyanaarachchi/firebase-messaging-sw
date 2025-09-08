// firebase-messaging-sw.js
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-messaging.js");

firebase.initializeApp({
  apiKey: "AIzaSyBzgYRDtGOhn4wleDNXPRzFY5y7tR83j5g",
  authDomain: "election-results-71951.firebaseapp.com",
  projectId: "election-results-71951",
  storageBucket: "election-results-71951.firebasestorage.app",
  messagingSenderId: "756369633278",
  appId: "1:756369633278:web:a7b2d044e528ebb4989aaf",
  measurementId: "G-EKDEXPPNCP"
});

const messaging = firebase.messaging();
