(function(){
"use strict";
var key="zp-affiliate-consent-v2";
var box=document.getElementById("affiliate-preferences");
if(!box)return;
var saved=null;
try{saved=window.localStorage.getItem(key);}catch(e){}
var message=document.getElementById("travel-consent-status");
var choices=box.querySelectorAll("[data-consent]");
if(message)message.textContent=saved==="allow"?"Current choice: travel offers allowed.":saved==="deny"?"Current choice: travel offers declined.":"Choose whether to enable optional travel offers.";
for(var i=0;i<choices.length;i++){(function(button){
button.disabled=false;
button.setAttribute("aria-pressed",String(saved===button.getAttribute("data-consent")));
button.addEventListener("click",function(){
var choice=button.getAttribute("data-consent");
try{window.localStorage.setItem(key,choice);}catch(e){if(message)message.textContent="Your browser could not save this preference. Optional travel tools remain disabled unless previously allowed. Check site storage settings.";return;}
var destination=document.querySelector("[data-widget]");
if(destination&&choice==="allow"){window.location.hash=destination.id;}
window.location.reload();
});
})(choices[i]);}
var sources={"airalo":"https://tpwidg.com/content?trs=613903&shmarker=819085.airalo-widget&locale=en&powered_by=true&color_button=%2312634f&color_focused=%2312634f&secondary=%23FFFFFF&dark=%2311100f&light=%23FFFFFF&special=%23C4C4C4&border_radius=15&plain=false&no_labels=true&promo_id=8588&campaign_id=541","aviasales":"https://tpwidg.com/content?currency=usd&trs=613903&shmarker=819085.aviasales-widget&show_hotels=true&powered_by=true&locale=en&searchUrl=www.aviasales.com%2Fsearch&primary_override=%2312634f&color_button=%2312634f&color_icons=%2332a8dd&dark=%2311100f&light=%23FFFFFF&secondary=%23FFFFFF&special=%23C4C4C4&color_focused=%2312634f&border_radius=15&no_labels=&plain=false&promo_id=7879&campaign_id=100"};
var slots=document.querySelectorAll("[data-widget]");
for(var j=0;j<slots.length;j++){(function(slot){
var src=sources[slot.getAttribute("data-widget")];if(!src)return;
var status=slot.querySelector("[data-widget-status]");
var enable=slot.querySelector("[data-open-preferences]");
if(saved!=="allow"){if(status&&saved==="deny")status.textContent="Travel offers are declined. You can change your preference below.";return;}
if(status)status.textContent="Loading partner search tool…";
if(enable)enable.hidden=true;
var s=document.createElement("script");s.async=true;s.charset="utf-8";s.src=src;
var timer=setTimeout(function(){if(status){status.hidden=false;status.textContent="The partner tool is taking longer than expected. Try refreshing or use the other travel guides.";}if(enable)enable.hidden=false;},12000);
s.onload=function(){clearTimeout(timer);if(status)status.hidden=true;};
s.onerror=function(){clearTimeout(timer);if(status){status.hidden=false;status.textContent="The partner tool could not load. Try refreshing or check whether your browser blocks partner scripts.";}if(enable)enable.hidden=false;};
slot.appendChild(s);
})(slots[j]);}
})();