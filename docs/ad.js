// شاشة إعلان قبل بداية كل دور. الزرار بيعدّيها على طول.
// إعلان تحت شرح اللعبة في شاشة دور كل لاعب
window.adSlot=()=>navigator.onLine?'<div style="margin:56px 0 24px;text-align:center"><small style="display:block;opacity:.6;margin-bottom:6px">'+(document.documentElement.lang==="en"?"Ad":"إعلان")+'</small><iframe src="../ad.html" width="300" height="250" scrolling="no" title="ad" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" style="border:0;max-width:100%"></iframe></div>':"";
(()=>{
  let pass=false;
  document.addEventListener("click",e=>{
    const b=e.target.closest('[data-a="start"],[data-a="again"],[data-a="deal"]');
    if(!b||pass||!navigator.onLine)return;
    e.stopPropagation();e.preventDefault();
    const en=document.documentElement.lang==="en";
    const o=document.createElement("div");
    o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
    o.style.cssText="position:fixed;inset:0;z-index:999;background:#0d0f16;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:auto;padding:16px";
    o.innerHTML='<small style="color:#8d909c;margin-bottom:8px">'+(en?"Ad":"إعلان")+'</small>'+
      '<iframe src="../ad.html" width="300" height="250" scrolling="no" title="ad" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" style="border:0;flex:none;pointer-events:none"></iframe>'+
      '<button type="button" style="margin-top:44px;width:300px;flex:none;font:inherit;font-weight:700;border:0;border-radius:14px;padding:15px;background:#ffc247;color:#16181f;cursor:pointer">'+(en?"Let's start ▶":"يلا نبدأ ▶")+'</button>';
    document.body.appendChild(o);
    // عشان الضغطة المزدوجة على «ابدأ» ماتدوسش على الإعلان بالغلط
    setTimeout(()=>{o.querySelector("iframe").style.pointerEvents="auto"},700);
    o.querySelector("button").onclick=()=>{o.remove();pass=true;b.click();pass=false};
  },true);
})();
