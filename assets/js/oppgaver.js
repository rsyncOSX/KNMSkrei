// Filter for oppgavelisten. Uten JavaScript vises hele listen.
(() => {
  const filter = document.querySelector('.oppgave-filter');
  const antall = document.querySelector('.oppgave-antall');
  const rader = [...document.querySelectorAll('table.oppgaver tbody tr')];
  if (!filter) return;
  const valg = [...filter.querySelectorAll('select')];

  const oppdater = () => {
    let n = 0;
    for (const rad of rader) {
      const vis = valg.every(({ value, dataset }) => {
        const verdi = rad.dataset[dataset.felt];
        return value === 'apne' ? verdi !== 'utført' : !value || verdi.split('|').includes(value);
      });
      rad.hidden = !vis;
      if (vis) n += 1;
    }
    antall.textContent = n === 0 ? 'Ingen oppgaver passer til valget.' : n === 1 ? '1 oppgave' : `${n} oppgaver`;
  };

  filter.hidden = false;
  filter.addEventListener('change', oppdater);
  oppdater();
})();
