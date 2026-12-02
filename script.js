const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  navigation.classList.toggle('open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
    navigation.classList.remove('open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();

const inquiryForm = document.querySelector('#inquiry-form');
const result = document.querySelector('#form-result');

inquiryForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;

  const data = new FormData(inquiryForm);
  const name = data.get('name').trim();
  const lines = [
    `Consulta de reparación${name ? ` de ${name}` : ''}`,
    `Marca: ${data.get('brand').trim()}`,
    `Modelo: ${data.get('model').trim()}`,
    `Necesidad: ${data.get('service')}`,
    data.get('details').trim() ? `Detalles: ${data.get('details').trim()}` : ''
  ].filter(Boolean);
  const message = lines.join('\n');

  try {
    await navigator.clipboard.writeText(message);
    result.textContent = 'Tu consulta está lista y se ha copiado. Pégala en el canal de contacto del negocio cuando esté configurado.';
  } catch {
    result.textContent = `Tu consulta está lista. Cópiala para enviarla por el canal de contacto del negocio:\n${message}`;
  }

  result.hidden = false;
  result.focus?.();
});
