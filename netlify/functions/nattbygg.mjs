// Kjører hver natt på Netlify. Bestiller et nytt bygg bare når dagens dato endrer listene på nettstedet,
// for hver publisering bruker av kvoten hos Netlify. Datoene kommer fra bygg.json, se layouts/home.bygg.json.
// Tidspunktet står i netlify.toml. Adressen til byggkroken ligger i miljøvariabelen BYGG_HOOK på Netlify.
export const trengerBygg = ({ bygget, endres }, idag) => endres.some((dag) => dag > bygget && dag <= idag);

export default async () => {
  const krok = process.env.BYGG_HOOK;
  if (!krok) throw new Error('Miljøvariabelen BYGG_HOOK mangler. Se README.md.');

  const svar = await fetch(new URL('/bygg.json', process.env.URL));
  if (!svar.ok) throw new Error(`Fikk ikke lest bygg.json: ${svar.status}`);

  const idag = new Date().toISOString().slice(0, 10);
  if (!trengerBygg(await svar.json(), idag)) {
    console.log(`${idag}: ingen lister endrer seg. Bygger ikke.`);
    return;
  }
  const bestilt = await fetch(krok, { method: 'POST' });
  if (!bestilt.ok) throw new Error(`Bygget ble ikke bestilt: ${bestilt.status}`);
  console.log(`${idag}: nytt bygg er bestilt.`);
};
