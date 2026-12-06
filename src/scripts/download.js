import { showToast } from './main.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-download-zip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Загрузка Petrikkkk_Kapustonko_Win64.zip (110.4 МБ) началась!');
    });
  });

  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copyText;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast('SHA-256 контрольная сумма скопирована');
      } catch {
        showToast('Скопируйте вручную: ' + value.slice(0, 16) + '...');
      }
    });
  });
});
