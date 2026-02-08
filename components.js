// assets/js/components.js
(function(){
  function getCfg(){ return window.PALEFIT || {}; }

  function headerHTML(){
    const c = getCfg();
    return `
    <header class="site-header">
      <div class="container">
        <div class="navbar">
          <a href="index.html" class="brand" aria-label="Ir al inicio">
           <img src="Monocromatico original.png" alt="Logo PaleFit" class="brand-logo-img">
          </a>

          <nav class="nav-links" aria-label="Navegación principal">
            <a href="index.html">Inicio</a>
            <a href="sabores.html">Sabores</a>
            <a href="productos.html">Productos</a>
            <a href="promos.html">Promos</a>
            <a href="nosotros.html">Nosotros</a>
            <a href="contacto.html">Contacto</a>
          </nav>

          <div class="nav-cta">
            <a class="cart-pill" href="carrito.html" aria-label="Ver carrito">
              <i class="bi bi-cart3"></i>
              <span>Carrito</span>
              <span id="cartCount" class="cart-count">0</span>
            </a>
            <button id="btnHamburger" class="hamburger" aria-label="Abrir menú">
              <i class="bi bi-list" style="font-size:1.25rem"></i>
            </button>
          </div>
        </div>
      </div>
    </header>

    <div id="mobileMenu" class="mobile-menu" aria-hidden="true">
      <div class="mobile-panel">
        <button id="btnCloseMenu" class="close" aria-label="Cerrar menú">
          <i class="bi bi-x-lg"></i>
        </button>
        <div style="clear:both"></div>

        <nav aria-label="Menú móvil">
          <a href="index.html"><i class="bi bi-house"></i> Inicio</a>
          <a href="sabores.html"><i class="bi bi-grid-3x3-gap"></i> Sabores</a>
          <a href="productos.html"><i class="bi bi-stars"></i> Productos</a>
          <a href="promos.html"><i class="bi bi-tags"></i> Promos</a>
          <a href="nosotros.html"><i class="bi bi-people"></i> Nosotros</a>
          <a href="contacto.html"><i class="bi bi-envelope"></i> Contacto</a>
          <a href="carrito.html"><i class="bi bi-cart3"></i> Carrito</a>
        </nav>

        <div style="margin-top:16px">
          <span class="badge"><i class="bi bi-clock"></i><span style="margin-left:6px">Horario: ${c.hours || ''}</span></span>
        </div>
      </div>
    </div>
    `;
  }

  function footerHTML(){
    const c = getCfg();
    const waLink = c.whatsapp ? `https://wa.me/${c.whatsapp}` : '#';
    const mapsLink = c.mapsQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.mapsQuery)}` : '#';

    return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <section>
            <div class="brand" style="margin-bottom:10px">
              <img src="Monocromatico.png" alt="Logo PaleFit" class="brand-logo-img">
            </div>
            <p class="note" style="margin:0"><i class="bi bi-geo-alt"></i> ${c.address || ''}</p>
            <p class="note" style="margin:6px 0 0"><i class="bi bi-clock"></i> ${c.hours || ''}</p>

            <div class="social" style="margin-top:12px">
              <a href="${c.instagram || '#'}" target="_blank" rel="noopener"><i class="bi bi-instagram"></i> Instagram</a>
              <a href="${c.pedidosya || '#'}" target="_blank" rel="noopener"><i class="bi bi-bag-check"></i> PedidosYa</a>
              <a href="${waLink}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp</a>
              <a href="${mapsLink}" target="_blank" rel="noopener"><i class="bi bi-geo-alt"></i> Mapa</a>
            </div>
            <small id="newsletterMsg" class="note"></small>
          </section>

          <section>
            <h4><i class="bi bi-link-45deg"></i> Enlaces</h4>
            <ul>
              <li><a href="index.html"><i class="bi bi-house"></i> Inicio</a></li>
              <li><a href="sabores.html"><i class="bi bi-grid-3x3-gap"></i> Sabores</a></li>
              <li><a href="productos.html"><i class="bi bi-stars"></i> Productos</a></li>
              <li><a href="promos.html"><i class="bi bi-tags"></i> Promos</a></li>
              <li><a href="carrito.html"><i class="bi bi-cart3"></i> Carrito</a></li>
            </ul>
          </section>

          <section>
            <h4><i class="bi bi-info-circle"></i> Ayuda</h4>
            <ul>
              <li><a href="contacto.html"><i class="bi bi-envelope"></i> Contacto</a></li>
              <li><a href="faq.html"><i class="bi bi-question-circle"></i> Preguntas frecuentes</a></li>
              <li><a href="nosotros.html"><i class="bi bi-people"></i> Nosotros</a></li>
              <li><a href="privacy.html"><i class="bi bi-shield-lock"></i> Privacidad</a></li>
              <li><a href="terms.html"><i class="bi bi-file-earmark-text"></i> Términos</a></li>
            </ul>
          </section>

          <section>
            <h4><i class="bi bi-telephone"></i> Contacto</h4>
            <ul>
              <li><a href="${waLink}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> ${c.phoneDisplay || 'WhatsApp'}</a></li>
              <li><a href="${mapsLink}" target="_blank" rel="noopener"><i class="bi bi-map"></i> Cómo llegar</a></li>
              <li><a href="${c.pedidosya || '#'}" target="_blank" rel="noopener"><i class="bi bi-truck"></i> Delivery online</a></li>
            </ul>
            <div class="badge" style="margin-top:12px"><i class="bi bi-heart"></i> Pet-friendly 🐾</div>
          </section>
        </div>

        <div class="footer-bottom">
          <small>© ${new Date().getFullYear()} • ${c.city || ''} • ${c.name || ''}</small>
          <div class="payments" aria-label="Medios de pago">
            <small>© Focus Advisers Systems</small>
          </div>
        </div>
      </div>
    </footer>
    `;
  }

  function mount(){
    const header = document.getElementById("siteHeader");
    const footer = document.getElementById("siteFooter");
    if(header) header.innerHTML = headerHTML();
    if(footer) footer.innerHTML = footerHTML();

    // Mobile menu
    const menu = document.getElementById("mobileMenu");
    const openBtn = document.getElementById("btnHamburger");
    const closeBtn = document.getElementById("btnCloseMenu");

    const open = () => { if(menu){ menu.style.display="block"; menu.setAttribute("aria-hidden","false"); } };
    const close = () => { if(menu){ menu.style.display="none"; menu.setAttribute("aria-hidden","true"); } };

    if(openBtn) openBtn.addEventListener("click", open);
    if(closeBtn) closeBtn.addEventListener("click", close);
    if(menu) menu.addEventListener("click", (e)=>{ if(e.target === menu) close(); });
    document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") close(); });

    // Newsletter (demo: guarda en localStorage)
    const form = document.getElementById('newsletterForm');
    const input = document.getElementById('newsletterEmail');
    const msg = document.getElementById('newsletterMsg');
    if(form && input && msg){
      form.addEventListener('submit', (ev)=>{
        ev.preventDefault();
        const email = (input.value || '').trim();
        if(!email || !email.includes('@')){
          msg.textContent = 'Por favor, ingresá un email válido.';
          return;
        }
        const key = 'palefit_newsletter_emails';
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        if(!list.includes(email)) list.push(email);
        localStorage.setItem(key, JSON.stringify(list));
        msg.textContent = '¡Listo! Te suscribiste correctamente.';
        input.value = '';
      });
    }
  }

  document.addEventListener("DOMContentLoaded", mount);
})();
