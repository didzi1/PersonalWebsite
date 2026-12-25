/* LIGHT AND DARK SWITCH
   The button names the mode you would switch to. The choice is saved in this
   browser (localStorage), so it is still there on the next visit. */
{
  const root = document.documentElement;
  const button = document.getElementById('mode');
  const device = matchMedia('(prefers-color-scheme: dark)');

  const isDark = () => root.dataset.mode ? root.dataset.mode === 'dark' : device.matches;
  const label = () => button.textContent = isDark() ? 'Light mode' : 'Dark mode';

  button.addEventListener('click', () => {
    root.dataset.mode = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('mode', root.dataset.mode); } catch { /* storage is off, so just switch for now */ }
    label();
  });
  device.addEventListener('change', label);                               // their device switched modes
  label();
}
