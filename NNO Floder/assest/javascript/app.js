const overlay = document.getElementById("overlay");
    const drawer  = document.getElementById("drawer");
    const openBtn = document.getElementById("openMenu");
    const closeBtn= document.getElementById("closeMenu");

    const focusableSelector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])'
    ].join(',');

    let lastFocus = null;

    function openDrawer(){
      lastFocus = document.activeElement;

      overlay.classList.add("open");
      drawer.classList.add("open");
      document.body.classList.add("lock");
      openBtn?.setAttribute("aria-expanded", "true");

      // focus first focusable in drawer
      const focusables = drawer.querySelectorAll(focusableSelector);
      (focusables[0] || closeBtn).focus();
    }

    function closeDrawer(){
      overlay.classList.remove("open");
      drawer.classList.remove("open");
      document.body.classList.remove("lock");
      openBtn?.setAttribute("aria-expanded", "false");

      if (lastFocus) lastFocus.focus();
    }

    openBtn?.addEventListener("click", openDrawer);
    closeBtn?.addEventListener("click", closeDrawer);
    overlay?.addEventListener("click", closeDrawer);

    // Close on ESC + focus trap
    document.addEventListener("keydown", (e) => {
      const isOpen = drawer.classList.contains("open");
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === "Tab") {
        const focusables = Array.from(drawer.querySelectorAll(focusableSelector));
        if (!focusables.length) return;

        const first = focusables[0];
        const last  = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    });

    // Close drawer after clicking a drawer link (nice UX)
    drawer.querySelectorAll("a[href^='#']").forEach(a => {
      a.addEventListener("click", () => closeDrawer());
    });

    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();