// DNS picker: show the addresses for the selected server.
document.querySelectorAll('.picker').forEach((picker) => {
  const root = picker.parentElement;
  const first = root.querySelector('.address');
  const second = root.querySelector('.address-backup');
  const about = root.querySelector('.address-about');
  const show = (input) => {
    first.textContent = input.value;
    second.textContent = input.dataset.second;
    about.textContent = input.dataset.about;
  };
  picker.addEventListener('change', (event) => show(event.target));
  // Browsers restore the last choice on reload.
  show(picker.querySelector('input:checked'));
});

// Copy the support address, for people without a mail app set up.
document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.textContent;
  button.hidden = !navigator.clipboard;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Address copied';
    } catch {
      button.textContent = button.dataset.copy;
    }
    setTimeout(() => { button.textContent = label; }, 2500);
  });
});
