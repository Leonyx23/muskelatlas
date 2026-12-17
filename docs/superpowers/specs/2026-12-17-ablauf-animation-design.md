# Abläufe animieren, unpassende Lagebilder korrigieren

**Ziel:** Ablaufschemata (Pfeilketten, `fl` in ORG_L/ORG_X) lassen sich als Animation abspielen; falsche Lagebilder werden korrigiert.

## Approaches
1. **CSS-Klassen + kleiner JS-Takt (gewählt):** Knopf „▶ Ablauf abspielen“ pro Schema, ein Timer setzt `.on` auf Schritt i, CSS animiert Aufleuchten und einen wandernden Punkt auf dem Pfeil. Kein neues Markup außer Knopf, keine Abhängigkeit.
2. SVG-Neuzeichnung jedes Schemas mit SMIL-Animation: hübscher, aber 65 Schemata neu layouten — zu viel.
3. Reine CSS-Endlosanimation ohne Steuerung: nicht pausierbar, lenkt beim Lesen ab.

## Verhalten
- Start/Pause per Knopf; Antippen eines Schritts springt dorthin; ~1,2 s je Schritt.
- Schemata mit `loop` laufen weiter, andere stoppen am Ende.
- `prefers-reduced-motion`: nur Aufleuchten, kein wandernder Punkt.

## Bilder
- Hirnstamm im Lagebild (OBR.stem): vor dem Kleinhirn, steiler zum Foramen magnum.
- Kehlkopf, Schilddrüse, Nebenschilddrüsen: Ausschnitt erweitert, damit Kiefer und Hals erkennbar sind.

## Nicht Teil
3D-Ansicht, Muskel-2D-Bilder (nur offensichtliche Fehler, falls gefunden).
