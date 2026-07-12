

// ========================================================= //
//  DATA — this is the only part you need to edit to add
//  // new flyers or events. No other code needs to change. 
// // ========================================================= 
// // Add a new flyer by adding one object to this array. // 
// "image" should be a filename sitting in the same folder as index.html. 
// // If you don't have an image yet, leave image as "" and a placeholder shows instead. 
const FLYERS = [ 
    {
         title: "Carnival Vol. 1",
          date: "Dec 2024",
           image: "" // e.g. "carnival1.jpg"
    },
     { 
        title: "Carnival Vol. 2",
         date: "Jun 2025",
          image: "" // e.g. "carnival2.jpg"
     } 
    ];
     // Add a new ticketed event here. Replace "ticketLink" with a real 
     // Stripe Payment Link (or Eventbrite link) when you set one up — 
     // // see the note at the bottom of this file for how. 
     const EVENTS = [
         {
             title: "Adorable Carnival 2026",
              date: "August 15, 2026",
               price: "Le 150", 
               description: "A full day of music, food, and community. Early tickets recommended.", 
               ticketLink: "#" // <-- replace with your real Stripe/Eventbrite link 
        },
         { 
            title: "End of Year Bash",
             date: "December 20, 2026",
              price: "Le 100",
               description: "Closing out the year with the Adorable Guys community.",
                ticketLink: "#" // <-- replace with your real Stripe/Eventbrite link 
                } 
            ]; 
            // ========================================================= //
            //  RENDER FLYERS 
            // // ========================================================= 
            const flyerGrid = document.querySelector("#flyer-grid");
             function renderFlyers() {
                 flyerGrid.innerHTML = "";
                 
                 FLYERS.forEach((flyer, index) => { 
                    const card = document.createElement("div"); 
                    card.className = "flyer-card"; 
                    
                    const imgWrap = document.createElement("div");
                     imgWrap.className = "flyer-img-wrap";
                     
                     if (flyer.image) {
                         const img = document.createElement("img");
                          img.src = flyer.image;
                           img.alt = flyer.title; 
                          imgWrap.appendChild(img); 
                        } else { 
                            imgWrap.innerHTML = `<div class="flyer-placeholder">${flyer.title}</div>`; 
                        } 
                        
                        const info = document.createElement("div"); 
                        info.className = "flyer-info";
                         info.innerHTML = `<h4>${flyer.title}</h4><p>${flyer.date}</p>`;
                          card.append(imgWrap, info);
                           card.addEventListener("click", () => openModal(flyer)); 
                           flyerGrid.appendChild(card);
                         });
                         } 
                         // =========================================================
                         //  // RENDER TICKETS
                         //  // =========================================================
                          const ticketGrid = document.querySelector("#ticket-grid");
                          
                          function renderTickets()
                           { ticketGrid.innerHTML = "";
                            
                            EVENTS.forEach(event => { 
                                const card = document.createElement("div"); 
                                card.className = "ticket-card"; 
                                card.innerHTML = `
                                 <span class="ticket-date">${event.date}</span> 
                                 <h3>${event.title}</h3>
                                  <p class="ticket-desc">${event.description}</p> 
                                  <span class="ticket-price">${event.price}</span>
                                   <a href="${event.ticketLink}" class="btn btn-primary" target="_blank" rel="noopener">Buy Ticket</a>
                                    `; 
                                    ticketGrid.appendChild(card); 
                                });
                             } 
                             // ========================================================= 
                             // // FLYER MODAL (lightbox)
                             //
                              // =========================================================
                               const modal = document.querySelector("#flyer-modal"); 
                               const modalImg = document.querySelector("#modal-img");
                                const modalTitle = document.querySelector("#modal-title");
                                 const modalDate = document.querySelector("#modal-date");
                                  const modalClose = document.querySelector("#modal-close"); 

                                  function openModal(flyer) {
                                     modalImg.src = flyer.image || "";
                                      modalImg.style.display = flyer.image ? "block" : "none";
                                       modalTitle.textContent = flyer.title;
                                        modalDate.textContent = flyer.date;
                                         modal.classList.add("open"); 
                                        }
                                         function closeModal() { 
                                            modal.classList.remove("open");
                                         }
                                          modalClose.addEventListener("click", closeModal);
                                           modal.addEventListener("click", (e) => {
                                             if (e.target === modal) closeModal();
                                              // click outside content closes it }); 
                                              // // =========================================================
                                              //  // MOBILE NAV TOGGLE // ========================================================= 
                                              const hamburger = document.querySelector("#hamburger"); 
                                              const navLinks = document.querySelector("#nav-links");

                                               hamburger.addEventListener("click", () => { 
                                                hamburger.classList.toggle("open"); 
                                                navLinks.classList.toggle("open"); 
                                            }); 
                                            // close mobile menu after tapping a link 
                                            navLinks.querySelectorAll("a").forEach(link => {
                                                 link.addEventListener("click", () => {
                                                     hamburger.classList.remove("open");
                                                      navLinks.classList.remove("open");
                                                     }); 
                                                    }); 
                                                    // ========================================================= 
                                                    // // ANIMATED STAT COUNTERS (About section) //
                                                    //  =========================================================
                                                     function animateCounters() {
                                                         const counters = document.querySelectorAll(".stat-num");
                                                         
                                                         counters.forEach(counter => { 
                                                            const target = parseInt(counter.dataset.count, 10); 
                                                            let current = 0; 
                                                            const step = Math.max(1, Math.ceil(target / 40));

                                                             const timer = setInterval(() => {
                                                                 current += step;
                                                                  if (current >= target) {
                                                                     current = target; 
                                                                     clearInterval(timer);
                                                                     }
                                                                      counter.textContent = current;
                                                                     }, 30);
                                                                     });
                                                                     } 
                                                                     // Only animate once, when the About section scrolls into view
                                                                      const aboutSection = document.querySelector("#about");
                                                                       const observer = new IntersectionObserver((entries) => {
                                                                         entries.forEach(entry => {
                                                                             if (entry.isIntersecting) {
                                                                                 animateCounters();
                                                                                  observer.disconnect(); // run only once
                                                                                   }
                                                                                 });
                                                                                 }, { threshold: 0.4 });
                                                                                  observer.observe(aboutSection); 
                                                                                  // ========================================================= 
                                                                                  // // CONTACT FORM (front-end only for now — see note below)
                                                                                  //  // ========================================================= 
                                                                                  const contactForm = document.querySelector("#contact-form"); 
                                                                                  const toast = document.querySelector("#toast"); 

                                                                                  function showToast(message) {
                                                                                     toast.textContent = message;
                                                                                      toast.classList.add("show");
                                                                                       setTimeout(() => toast.classList.remove("show"), 2800);
                                                                                     }
                                                                                     
                                                                                     contactForm.addEventListener("submit", (e) => {
                                                                                         e.preventDefault(); 
                                                                                         // NOTE: this currently just confirms the message locally.
                                                                                         //  // To actually receive these messages, connect this form to a
                                                                                         //  // service like Formspree or EmailJS (free tiers available) —
                                                                                         //  // ask me and I can wire that up.
                                                                                         showToast("Thanks! We'll get back to you soon.");
                                                                                          contactForm.reset();
                                                                                         }); 
                                                                                         // ========================================================= 
                                                                                         // // FOOTER YEAR (always current, no need to update manually) 
                                                                                         // // ========================================================= 
                                                                                         document.querySelector("#year").textContent = new Date().getFullYear(); 
                                                                                         // ========================================================= 
                                                                                         // // INIT // ========================================================= 
                                                                                         renderFlyers();
                                                                                          renderTickets(); 
                                                                                          // ========================================================= 
                                                                                          // // HOW TO ADD REAL TICKET LINKS (Stripe): 
                                                                                          // // 1. Create a free Stripe account at stripe.com 
                                                                                          // // 2. Dashboard → Payment Links → Create a new one for each event 
                                                                                          // // 3. Copy the generated URL (looks like https://buy.stripe.com/xxxx) 
                                                                                          // // 4. Paste it into the "ticketLink" field for that event above 
                                                                                          // // ============================================
