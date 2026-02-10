// Electrohub - simple, clean JS (no frameworks)
// Features:
// 1) Active nav highlighting
// 2) Product search + category filter on products page
// 3) Contact form validation + localStorage draft

(function(){
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("[data-nav]").forEach(a=>{
    const href = (a.getAttribute("href")||"").toLowerCase();
    if(href === path) a.classList.add("active");
  });

  // PRODUCTS
  const search = document.getElementById("search");
  const category = document.getElementById("category");
  const cards = [...document.querySelectorAll("[data-product]")];

  function applyFilters(){
    const q = (search?.value || "").trim().toLowerCase();
    const c = (category?.value || "all").toLowerCase();

    cards.forEach(card=>{
      const name = (card.getAttribute("data-name")||"").toLowerCase();
      const cat = (card.getAttribute("data-cat")||"").toLowerCase();
      const okQ = !q || name.includes(q);
      const okC = (c === "all") || (cat === c);
      card.style.display = (okQ && okC) ? "" : "none";
    });
  }
  if(search) search.addEventListener("input", applyFilters);
  if(category) category.addEventListener("change", applyFilters);

  // CONTACT
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  function setStatus(msg, good){
    if(!status) return;
    status.textContent = msg;
    status.style.borderColor = good ? "rgba(22,163,74,.35)" : "rgba(220,38,38,.35)";
    status.style.background = good ? "rgba(22,163,74,.08)" : "rgba(220,38,38,.08)";
    status.style.color = good ? "#14532d" : "#7f1d1d";
  }

  if(form){
    const fields = ["fullName","email","phone","subject","message"];
    // Load draft
    try{
      fields.forEach(id=>{
        const el = document.getElementById(id);
        const saved = localStorage.getItem("electrohub_"+id);
        if(el && saved) el.value = saved;
      });
    }catch(e){}

    // Save draft
    fields.forEach(id=>{
      const el = document.getElementById(id);
      if(!el) return;
      el.addEventListener("input", ()=>{
        try{ localStorage.setItem("electrohub_"+id, el.value); }catch(e){}
      });
    });

    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const fullName = document.getElementById("fullName")?.value.trim();
      const email = document.getElementById("email")?.value.trim();
      const phone = document.getElementById("phone")?.value.trim();
      const subject = document.getElementById("subject")?.value.trim();
      const message = document.getElementById("message")?.value.trim();

      if(!fullName || fullName.length < 3) return setStatus("Please enter your full name (at least 3 characters).", false);
      if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus("Please enter a valid email address.", false);
      if(phone && phone.replace(/\D/g,"").length < 9) return setStatus("Phone number looks too short. Please check it.", false);
      if(!subject) return setStatus("Please select a subject.", false);
      if(!message || message.length < 12) return setStatus("Message should be at least 12 characters.", false);

      setStatus("Message validated successfully. (Demo) Your message would be sent to Electrohub support.", true);

      // Clear draft
      try{
        ["fullName","email","phone","subject","message"].forEach(id=>localStorage.removeItem("electrohub_"+id));
      }catch(e){}

      form.reset();
    });
  }
})();