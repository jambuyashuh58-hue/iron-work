class CartDrawer {
  constructor() {
    this.drawer = document.querySelector('.cart-drawer');
    this.overlay = document.querySelector('.cart-drawer-overlay');
    this.closeBtn = document.querySelector('.cart-drawer__close');
    this.openBtns = document.querySelectorAll('[data-cart-toggle]');
    
    this.init();
  }

  init() {
    this.openBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
  }

  open() {
    this.drawer.classList.add('is-active');
    document.body.style.overflow = 'hidden';
    this.renderContents();
  }

  close() {
    this.drawer.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  async renderContents() {
    const response = await fetch('/cart?view=drawer');
    const html = await response.text();
    this.drawer.querySelector('.cart-drawer__inner').innerHTML = html;
    this.updateProgressBar();
  }

  updateProgressBar() {
    const progressFill = this.drawer.querySelector('.progress-bar__fill');
    if (!progressFill) return;
    
    const total = parseInt(progressFill.dataset.total);
    const threshold = parseInt(progressFill.dataset.threshold);
    const percentage = Math.min((total / threshold) * 100, 100);
    progressFill.style.width = `${percentage}%`;
  }
}

class ProductForm {
  constructor(form) {
    this.form = form;
    this.init();
  }

  init() {
    this.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(this.form);
      
      try {
        const response = await fetch(window.routes.cart_add_url, {
          method: 'POST',
          body: formData,
          headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });
        
        if (response.ok) {
          window.cartDrawer.open();
        }
      } catch (error) {
        console.error('Error adding to cart:', error);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.cartDrawer = new CartDrawer();
  
  document.querySelectorAll('form[action="/cart/add"]').forEach(form => {
    new ProductForm(form);
  });

  // Tabs
  document.querySelectorAll('.tabs__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      const container = btn.closest('.tabs');
      
      container.querySelectorAll('.tabs__btn').forEach(b => b.classList.remove('is-active'));
      container.querySelectorAll('.tabs__content').forEach(c => c.classList.remove('is-active'));
      
      btn.classList.add('is-active');
      container.querySelector(`#${tabId}`).classList.add('is-active');
    });
  });
});
