import"./hoisted.BlWHYtZ-.js";const t=document.getElementById("contact-form");t?.addEventListener("submit",o=>{o.preventDefault();const e=new FormData(t),n=`${e.get("message")}

— ${e.get("name")} (${e.get("from")})`;location.href=`mailto:${t.dataset.email}?subject=${encodeURIComponent(String(e.get("subject")))}&body=${encodeURIComponent(n)}`});
