# Abläufe animieren, Lagebilder korrigieren – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Ablaufschemata abspielbar machen; Hirnstamm- und Halsbilder korrigieren.
**Architecture:** `flow()` in `opgLong` (index.html) bekommt einen Abspielknopf; ein delegierter Klick-Handler taktet `.on`/`.done` über die Schritte; CSS animiert. Lagebilder: Werte in `OBR.stem`, `OBR.cbl`, `ORGAN_MAP` anpassen.
**Tech Stack:** Vanilla JS/CSS in `index.html`, Prüfung mit Playwright (vorinstalliert).
**Spec:** docs/superpowers/specs/2026-12-17-ablauf-animation-design.md

## Global Constraints
- Keine neuen Abhängigkeiten; alles in `index.html`.
- `prefers-reduced-motion`: kein wandernder Punkt.
- Texte deutsch, Stil wie die App.

## Review Focus
- Seitenwechsel während Wiedergabe: Timer muss stoppen (Element nicht mehr im DOM).
- Zwei Schemata gleichzeitig: Start des einen stoppt das andere nicht fehlerhaft.
- Horizontale Kette (`ofh`) und vertikale Kette (`oflb`) beide animiert.
- Antippen eines Schritts springt dorthin.
- Kein JS-Fehler beim Laden aller 37 Organseiten.

### Task 1: Ablauf-Wiedergabe
**Files:** Modify `index.html` (CSS-Block ~Zeile 636, `flow` in `opgLong` ~8670, Event-Delegation)
- [ ] Knopf `<button class="oflp">▶ Ablauf abspielen</button>` in beiden `flow`-Varianten; Schritte tragen Klasse `ofls`, Pfeile `ofla`/`oflx`.
- [ ] Funktion `flowPlay(fig, from)`: setzt alle 1200 ms nächsten Schritt `.on`, vorige `.done`, Pfeil davor `.go`; Ende → Stop oder (bei `.loop`) Neustart; stoppt, wenn `!fig.isConnected`.
- [ ] Playwright-Check: Organ „Ren“ Reiter Funktion, Knopf klicken, nach 2,6 s ist Schritt 3 `.on`; keine pageerror.
- [ ] Commit.

### Task 2: Lagebilder
**Files:** Modify `index.html` (`OBR`, `ORGAN_MAP`)
- [ ] Hirnstamm vor das Kleinhirn, steiler; Rückenmark schließt an.
- [ ] Ausschnitt Larynx/Thyroidea/Parathyroideae nach oben erweitern.
- [ ] Vorher/Nachher-Screenshots vergleichen; Commit.
