// UPO NEWS: titulares en español desde Google Noticias RSS.
// Requiere un binding de Cloudflare KV llamado UPO_NEWS para sincronizar panel y overlay.
const QUERIES=[
["Estados Unidos","Estados Unidos noticias","Google Noticias"],
["Latinoamérica","Latinoamérica noticias","Google Noticias"],
["Internacionales","noticias internacionales mundo","Google Noticias"],
["Entretenimiento","entretenimiento cine música famosos noticias","Google Noticias"],
["Tecnología","tecnología inteligencia artificial ciencia noticias","Google Noticias"],
["Deportes","deportes fútbol deportes internacionales noticias","Google Noticias"]
];
const C={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
function clean(s){return(s||"").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim()}
function tag(b,n){let m=b.match(new RegExp("<"+n+"(?:\\s[^>]*)?>([\\s\\S]*?)</"+n+">","i"));return m?clean(m[1]):""}
export default{async fetch(req,env){if(req.method==="OPTIONS")return new Response(null,{headers:C});let u=new URL(req.url);
if(u.pathname==="/state"){if(!env.UPO_NEWS)return new Response(JSON.stringify({error:"Falta binding KV UPO_NEWS"}),{status:500,headers:{...C,"Content-Type":"application/json"}});if(req.method==="POST"){await env.UPO_NEWS.put("state",JSON.stringify(await req.json()));return new Response('{"ok":true}',{headers:{...C,"Content-Type":"application/json"}})}return new Response(await env.UPO_NEWS.get("state")||"{}",{headers:{...C,"Content-Type":"application/json"}})}
let selected=(u.searchParams.get("categories")||"").split(",").filter(Boolean),feeds=QUERIES.filter(f=>!selected.length||selected.includes(f[0])),items=[];
await Promise.all(feeds.map(async f=>{try{let rss="https://news.google.com/rss/search?q="+encodeURIComponent(f[1])+"&hl=es-419&gl=US&ceid=US:es-419";let r=await fetch(rss,{headers:{"User-Agent":"Mozilla/5.0 UPO-News-Ticker/2.1"}});if(!r.ok)return;let x=await r.text(),blocks=[...x.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map(m=>m[0]);for(let b of blocks.slice(0,12)){let title=tag(b,"title"),link=tag(b,"link"),publisher=tag(b,"source");if(title)items.push({title,source:publisher||"Google Noticias",category:f[0],link})}}catch(e){}}));
return new Response(JSON.stringify({items:items.slice(0,60),updated:new Date().toISOString(),language:"es-419"}),{headers:{...C,"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=180"}})}};
