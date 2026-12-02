// Cloudflare Worker: RSS-to-JSON bridge for UPO News
// Deploy as a Worker. It fetches public RSS feeds and returns normalized headlines.
const FEEDS = [
  ["Estados Unidos","https://feeds.npr.org/1001/rss.xml","NPR"],
  ["Latinoamérica","https://feeds.bbci.co.uk/mundo/america_latina/rss.xml","BBC Mundo"],
  ["Internacionales","https://feeds.bbci.co.uk/news/world/rss.xml","BBC News"],
  ["Entretenimiento","https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml","BBC"],
  ["Tecnología","https://feeds.bbci.co.uk/news/technology/rss.xml","BBC"],
  ["Deportes","https://feeds.bbci.co.uk/sport/rss.xml","BBC Sport"]
];
const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
function xmlText(s){return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim()}
function tag(block,name){let m=block.match(new RegExp("<"+name+"(?:\\s[^>]*)?>([\\s\\S]*?)</"+name+">","i"));return m?xmlText(m[1]):""}
export default {async fetch(req){if(req.method==="OPTIONS")return new Response(null,{headers:cors});let url=new URL(req.url);let selected=(url.searchParams.get("categories")||"").split(",").filter(Boolean);let feeds=FEEDS.filter(f=>!selected.length||selected.includes(f[0]));let items=[];
await Promise.all(feeds.map(async f=>{try{let r=await fetch(f[1],{headers:{"User-Agent":"UPO-News-Ticker/1.0"}});if(!r.ok)return;let x=await r.text();let blocks=[...x.matchAll(/<item\b[\s\S]*?<\/item>/gi)].map(m=>m[0]);if(!blocks.length)blocks=[...x.matchAll(/<entry\b[\s\S]*?<\/entry>/gi)].map(m=>m[0]);for(let b of blocks.slice(0,12)){let title=tag(b,"title");let link=tag(b,"link")||((b.match(/<link[^>]+href=["']([^"']+)/i)||[])[1]||"");if(title)items.push({title,source:f[2],category:f[0],link})}}catch(e){}}));
return new Response(JSON.stringify({items:items.slice(0,60),updated:new Date().toISOString()}),{headers:{...cors,"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=300"}})}};
