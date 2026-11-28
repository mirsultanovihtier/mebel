// BU YERGA O'ZINGIZNING WHATSAPP RAQAMINGIZNI YOZING.
// Xalqaro format: davlat kodi bilan, + belgisisiz. Masalan: 998901234567
const WHATSAPP_NUMBER = '998901234567';

function sendWhatsApp(productName = '') {
  const message = productName
    ? `Assalomu alaykum! ${productName} haqida ma'lumot olmoqchiman. Buyurtma berish shartlari qanday?`
    : 'Assalomu alaykum! Mebellaringiz haqida ma’lumot olmoqchiman.';
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// Kategoriya bo'yicha mahsulotlarni saralash
const filterButtons = document.querySelectorAll('.filter');
const productCards = document.querySelectorAll('.product-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    productCards.forEach(card => {
      card.style.display = category === 'all' || card.dataset.category === category ? '' : 'none';
    });
  });
});

// Har bir mahsulot uchun alohida WhatsApp buyurtmasi
document.querySelectorAll('.quick-order').forEach(button => {
  button.addEventListener('click', () => sendWhatsApp(button.dataset.product));
});
document.querySelectorAll('#contactWhatsapp, #floatingWhatsapp').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    sendWhatsApp();
  });
});

// Mobil menyu
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
