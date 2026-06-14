REDESIGN UX/UI – ALGORITMO DELL'AMORE

1. Nuova architettura homepage
- Hero immediata con headline, sottotitolo e doppia CTA.
- Introduzione: spiega il fenomeno in meno di 5 secondi.
- Problema: scelta infinita, profilo, swipe.
- Analisi: card tematiche su dopamina, sociologia e sicurezza.
- Conseguenze: rifiuto invisibile, ansia, confronto.
- Dati: KPI cards e contatori animati.
- Riflessione finale: tecnologia critica ma non pessimista.
- CTA finale: percorso guidato tra le pagine.

2. Wireframe descrittivo
- Navbar sticky: logo, voci chiare, hamburger mobile.
- Hero: testo a sinistra, mockup smartphone a destra.
- Sezioni split: testo/visual alternati.
- Card grid: tre argomenti principali.
- KPI: blocchi scuri ad alto contrasto.
- Footer semplice con contesto editoriale.

3. Design system
- Primario: #FD5068
- Secondario: #FF7854
- Gradiente: linear-gradient(135deg,#FD5068,#FF7854)
- Neutri: #111111, #333333, #666666, #F5F5F5, #FFFFFF
- Font: Proxima Nova con fallback Inter/system-ui
- H1: 64px desktop, 42px circa mobile tramite clamp
- H2: 48px desktop, 32px circa mobile tramite clamp
- Body: 18px, line-height 1.7
- Max-width testi: 65ch

4. Layout desktop
- Griglia massima 1180px.
- Hero a due colonne.
- Sezioni alternabili 50/50.
- Card a tre colonne.
- KPI a tre colonne.

5. Layout mobile
- Mobile first responsive sotto 880px.
- Navbar hamburger fullscreen.
- Tutte le griglie diventano una colonna.
- Testi sempre leggibili e mai a larghezza piena eccessiva.
- CTA grandi e facilmente cliccabili.

6. Component library
- Navbar sticky
- Logo mark
- Button primary, secondary, outline, dark
- Card editoriale
- KPI card con contatore
- Split section
- Visual placeholder astratto
- CTA block
- Glossary card
- Animated chart bar

7. Miglioramenti UX motivati
- Chiarezza: titoli forti, sottotitoli e CTA sempre visibili.
- Scansione: card, paragrafi brevi e parole chiave.
- Riduzione carico cognitivo: una sezione = una funzione.
- Coerenza: palette e componenti ripetuti.
- Accessibilità: focus visibile, skip link, aria-label, contrasto elevato, font minimo leggibile.
- Mobile first: navigazione semplificata, layout verticale, touch target ampi.

8. Suggerimenti CSS e animazioni
- Fade-in allo scroll con IntersectionObserver.
- Hover card con lieve elevazione.
- Navbar compatta allo scroll.
- Counter progressivi nei KPI.
- Barre animate nei grafici.
- Durate 300–500ms per microinterazioni, 1200ms per contatori.
- Supporto prefers-reduced-motion.


AGGIORNAMENTO TIPOGRAFICO
- Body: 1rem / 16px, line-height 1.6.
- H1: 2.5rem–3rem.
- H2/H3: 1.5rem–2rem con contrasto di peso.
- Lunghezza riga: max 70ch, coerente con il range 60–75 caratteri.
- Gerarchia più leggibile e proporzionata secondo le regole indicate.
