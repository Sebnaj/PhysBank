'use strict';
const CACHE='physbank-v0.9';const ASSETS=['./','./index.html','./core.js','./app.js','./storage.js','./roster.js','./security.js','./style.css','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='ACTIVATE')self.skipWaiting()});
// Keep old caches temporarily so another open tab can still finish its work. No IndexedDB deletion.
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;e.respondWith((async()=>{const cache=await caches.open(CACHE);if(e.request.mode==='navigate')return (await cache.match('./index.html'))||fetch(e.request);return (await cache.match(e.request))||fetch(e.request)})())});
