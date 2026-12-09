(function () {
"use strict";
var key="zp-affiliate-consent-v2";
var box=document.getElementById("affiliate-preferences");
if(!box)return;
var saved=null;
try{saved=localStorage.getItem(key);}catch(e){}
function preferences(){box.hidden=false;box.scrollIntoView({block:"nearest"});box.querySelector("button").focus();}
if(saved!=="allow"&&saved!=="deny")box.hidden=false;
document.querySelectorAll("#open-preferences,[data-open-preferences]").forEach(function(b){b.addEventListener("click",preferences);});
box.querySelectorAll("[data-consent]").forEach(function(b){b.addEventListener("click",function(){try{localStorage.setItem(key,b.getAttribute("data-consent"));}catch(e){return;}location.reload();});});
var sources={"airalo":"https://tpwidg.com/content?trs=613903&shmarker=819085.airalo-widget&locale=en&powered_by=true&color_button=%2312634f&color_focused=%2312634f&secondary=%23FFFFFF&dark=%2311100f&light=%23FFFFFF&special=%23C4C4C4&border_radius=15&plain=false&no_labels=true&promo_id=8588&campaign_id=541","aviasales":"https://tpwidg.com/content?currency=usd&trs=613903&shmarker=819085.aviasales-widget&show_hotels=true&powered_by=true&locale=en&searchUrl=www.aviasales.com%2Fsearch&primary_override=%2312634f&color_button=%2312634f&color_icons=%2332a8dd&dark=%2311100f&light=%23FFFFFF&secondary=%23FFFFFF&special=%23C4C4C4&color_focused=%2312634f&border_radius=15&no_labels=&plain=false&promo_id=7879&campaign_id=100"};
if(saved!=="allow")return;
document.querySelectorAll("[data-widget]").forEach(function(slot){
var src=sources[slot.getAttribute("data-widget")];if(!src)return;
var status=slot.querySelector("[data-widget-status]");var enable=slot.querySelector("[data-open-preferences]");
if(status)status.textContent="Loading partner search tool…";
if(enable)enable.hidden=true;
var s=document.createElement("script");s.async=true;s.charset="utf-8";s.src=src;
s.onload=function(){if(status)status.hidden=true;};
s.onerror=function(){if(status)status.textContent="The partner search tool could not load. Please try again later.";if(enable)enable.hidden=false;};
slot.appendChild(s);
});
})();