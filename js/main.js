/* ==========================================================================
   LifeLink AI — main.js
   Shared, page-agnostic behavior: mobile nav, sidebar toggle, modal, toast.
   Page-specific logic lives in auth.js / admin.js.
   ========================================================================== */

// ---- Mobile navbar toggle (public pages) ------------------------------
function initNavbarToggle() {
  const toggle = document.querySelector('.navbar__toggle');
  const links = document.querySelector('.navbar__links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    links.classList.toggle('mobile-open');
  });
}

// ---- Sidebar toggle (Patient/Donor/Hospital/Admin dashboards) ------------
// Guarded against being wired twice (defensive — main.js is only loaded
// once per page today, but this makes repeat calls a safe no-op instead of
// silently stacking a second set of listeners that would fight each other).
function initSidebarToggle() {
  const toggle = document.querySelector('[data-sidebar-toggle]');
  const sidebar = document.querySelector('.sidebar');
  if (!toggle || !sidebar) return;
  if (toggle.dataset.sidebarToggleWired === 'true') return;
  toggle.dataset.sidebarToggleWired = 'true';

  toggle.addEventListener('click', (e) => {
    // Stop this click from also reaching the document-level listener below.
    // On some mobile browsers a single tap can replay as both a 'click' on
    // the button AND a bubbled 'click' seen by document in the same tick;
    // without this, that could open then immediately close the sidebar in
    // one tap, which looks exactly like "the menu doesn't work".
    e.stopPropagation();
    sidebar.classList.toggle('open');
  });

  // Tapping a nav link inside the open sidebar should navigate normally —
  // just also drop the 'open' class so the next page doesn't inherit it.
  sidebar.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => sidebar.classList.remove('open'));
  });

  // Click outside the open sidebar (and outside the toggle) closes it.
  document.addEventListener('click', (e) => {
    if (!sidebar.classList.contains('open')) return;
    if (sidebar.contains(e.target) || toggle.contains(e.target)) return;
    sidebar.classList.remove('open');
  });

  // Resizing back up to desktop shouldn't leave a stale 'open' state.
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) sidebar.classList.remove('open');
  });
}

// ---- Modal helpers -------------------------------------------------------
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

function initModalDismiss() {
  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const overlay = btn.closest('.modal-overlay');
      if (overlay) overlay.classList.remove('open');
    });
  });
}

// ---- Toast / notification (frontend-only demo feedback) -----------------
function showToast(message, type = 'info') {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    document.body.appendChild(stack);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  stack.appendChild(toast);

  setTimeout(() => toast.remove(), 3200);
}

// ---- Init -----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initNavbarToggle();
  initSidebarToggle();
  initModalDismiss();
});
