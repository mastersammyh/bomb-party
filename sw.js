// 폭탄 돌리기는 온라인 게임이라 저장하지 않고 항상 최신 화면을 불러와요
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="background:#1a1e26;color:#fff3d0;font-family:sans-serif;padding:40px;text-align:center"><h2>💣 인터넷 연결이 필요해요</h2><p>연결한 뒤 다시 열어 주세요</p></body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
