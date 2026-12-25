/* TABS
   Clicking a tab changes the end of the address, for example to #projects.
   We read that word, show the matching section and hide the others. */
{
  const pages = [...document.querySelectorAll('main > section')];
  const tabs = [...document.querySelectorAll('nav a')];

  function showPage() {
    const name = location.hash.slice(1);                                  // "#projects" becomes "projects"
    const page = pages.find(p => p.id === 'v-' + name) || pages[0];       // unknown name? show Home
    pages.forEach(p => p.hidden = p !== page);
    document.body.dataset.page = page.id.slice(2);                        // the CSS uses this to pick the page color
    tabs.forEach(t => {
      if (t.getAttribute('href') === '#' + page.id.slice(2)) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
    scrollTo(0, 0);
  }
  addEventListener('hashchange', showPage);
  showPage();
}
