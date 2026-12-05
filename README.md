# Årstiderna med Kotten – väder och kläder

A Skolappar app for förskolan (children aged 3–5): the four Swedish seasons, the weather and what
happens next in nature. Kotten guides the child; every instruction is spoken (recorded lines), so
nothing needs to be read. Plain HTML, CSS and JavaScript, no build step, built on Skolappar's "grund"
starter.

## Activities (a round is 4–6 pictures, then Kotten cheers and asks "en gång till?")

1. **Klä barnet efter vädret** – rain, snow or sun behind a child; drag (or tap) the two things the
   child needs: regnjacka + gummistövlar, mössa + vantar, keps/sandaler/solglasögon.
2. **Vilken årstid?** – drag a picture to one of four seasons (the same tree in winter, spring,
   summer, autumn): snögubbe, pulka, tussilago, fågelbo med ägg, bad i sjön, blåbär, löv som faller,
   äpplen.
3. **Trädet genom året** – "here is the tree in winter, what comes next?": the child follows the tree
   once round the year.
4. **Vad händer sen?** – snögubbe i solen → vatten, vattenpöl när det blir kallt → is, frö + regn →
   blomma, ägg → fågelungar, larv → fjäril, mörka moln → regn.

A wrong try: the card wiggles, a ✗ shows, and Kotten says a hint. After two tries Kotten shows the
answer (a pulsing ring and a pointing hand) and the child puts it in place. No timer, nothing to lose.

## Lpfö 18 (förskolans läroplan)

No centralt innehåll in förskolan, so `curriculum.json` is `[]`. The app supports these goals
(Lpfö 18, 2.2 Utveckling och lärande), in plain words:

- förståelse för naturens kretslopp och för hur människor, natur och samhälle påverkar varandra
  (the seasons in order, dressing for the weather)
- förmåga att urskilja, utforska, ställa frågor om och samtala om naturvetenskap
- kunskap om växter och djur samt enkla kemiska processer och fysikaliska fenomen (snow melts,
  water freezes, a seed grows, eggs hatch, a caterpillar becomes a butterfly)

## Files

- `tasks.js` – the content: the four activities, their banks and every spoken line
- `app.js` – the engine: rounds, drag and tap (pointer events, both everywhere), recorded speech,
  Kotten's moods, the reward, progress kept on the device (`localStorage`: sound and rounds played)
- `art.js` – pictures drawn in code: the child and its clothes, the weather, the tree in four
  seasons, weather symbols
- `bilder/kotten-*.svg` – Kotten, the official pictures from skolappar.org/kotten/
- `bilder/*.svg` – the other pictures (snögubbe, pulka, tussilago …), drawn for this app as SVG in
  the same flat picture-book style (Shipholm's `draw` did not answer while the app was built)
- `ljud/*.mp3` – 48 recorded lines, Shipholm `speak`, voice `omni` (texts in `ljud/lines.json`).
  OmniVoice is CC BY-NC; the attribution is in the "För vuxna" box and in short on the start screen.

Play data through Skolappar's snippet: `round_start`, `level` (activity 1–4), `hint` (a wrong try),
`round_done` (percent right on the first try), `sound_off`.
