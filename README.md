# 🏠 Haushalts-Liste

Eine moderne, interaktive Web-App zur Verwaltung von Haushaltsaufgaben mit Echtzeit-Synchronisation.

## ✨ Features

### 📱 Mobile-Optimiert

- Perfekt für iPhone 11 Pro, iPhone 16 und alle anderen Smartphones
- Touch-optimierte Buttons und Bedienung
- Responsive Design für alle Bildschirmgrößen

### 🎨 4 Aufgaben-Status

- 🔴 **Zu erledigen** = Nicht erledigt
- 🟠 **In Arbeit** = Am Aufräumen
- 🟢 **Erledigt** = Fertig
- ⬜ **Nicht zutreffend** = Grau
- 🎯 **Intelligente Auswahl:** Klicke auf einen Status und wähle direkt den gewünschten Zustand
- ⚡ **Bulk-Update:** Setze alle grauen Aufgaben auf Etagen- oder Raum-Ebene auf einmal
- 🔍 **Filter-Funktion:** Zeige nur Etagen/Räume mit bestimmtem Status

### ⚡ Dynamische Verwaltung

- ➕ Etagen hinzufügen und bearbeiten
- ➕ Räume pro Etage hinzufügen
- ➕ Aufgaben für alle Räume einer Etage gleichzeitig erstellen
- ✏️ Alles ist editierbar
- 🗑️ Etagen, Räume und einzelne Aufgaben löschen
- 🔄 Reset-Button zum Zurücksetzen aller Daten
- 🔍 Filter nach Status zur besseren Übersicht

### 💬 Kommentar-System

- Chat-ähnliches Layout für Team-Kommunikation
- Jeder Benutzer hat einen eigenen Namen
- Eigene Kommentare (rechts, lila) vs. andere Kommentare (links, weiß)
- Nur eigene Kommentare können gelöscht werden
- Echtzeit-Synchronisation mit Firebase (optional)
- Timestamps bei jedem Kommentar

### 🌐 Echtzeit-Synchronisation (Optional)

- Mehrere Personen können gleichzeitig arbeiten
- Änderungen werden in Echtzeit auf allen Geräten synchronisiert
- Automatisches Backup in Local Storage als Fallback
- Funktioniert auch komplett offline

## 🚀 Quick Start

### Option 1: Ohne Synchronisation (Local Storage)

1. Öffne `index.html` direkt im Browser
2. Die App funktioniert sofort!
3. Daten werden nur auf deinem Gerät gespeichert

### Option 2: Mit Echtzeit-Synchronisation (Firebase)

1. Folge der Anleitung in [FIREBASE_SETUP.md](FIREBASE_SETUP.md)
2. Erstelle ein kostenloses Firebase-Projekt
3. Trage deine Firebase-Config in `index.html` ein
4. Deploy auf Vercel oder einem anderen Hosting

## 📦 Vercel Deployment

### Via Vercel CLI

```bash
npm i -g vercel
cd haushalts-liste
vercel
```

### Via GitHub + Vercel Dashboard

1. Pushe den Code zu GitHub (bereits erledigt! ✅)
2. Gehe zu [vercel.com](https://vercel.com)
3. Klicke auf "New Project"
4. Importiere dein GitHub Repository
5. Klicke auf "Deploy"

Fertig! 🎉 Deine App ist jetzt unter einer URL erreichbar.

## 🔧 Technische Details

### Dateien

- `index.html` - Komplette App (HTML + CSS + JavaScript)
- `FIREBASE_SETUP.md` - Anleitung für Firebase-Einrichtung
- `README.md` - Diese Datei

### Technologien

- Vanilla JavaScript (keine Dependencies!)
- Firebase Firestore (optional)
- CSS Grid & Flexbox
- Local Storage als Fallback

### Browser-Kompatibilität

- ✅ Chrome/Edge (empfohlen)
- ✅ Safari (iOS + macOS)
- ✅ Firefox
- ✅ Alle modernen Mobile Browser

## 📝 Nutzung

### Status ändern

Klicke auf einen Status-Button und wähle den gewünschten Status aus dem Menü:

- 🔴 **Zu erledigen** - Nicht erledigt
- 🟠 **In Arbeit** - Am Aufräumen
- 🟢 **Erledigt** - Fertig
- ⬜ **Nicht zutreffend** - Grau

Du kannst von jedem Status direkt zu jedem anderen Status springen - perfekt um schnell den richtigen Status zu setzen!

### 🔍 Filtern nach Status

Im Header findest du Filter-Buttons, um die Ansicht nach Status zu filtern:

- **Alle** - Zeigt alle Etagen und Räume
- **🔴 Zu erledigen** - Zeigt nur Etagen/Räume mit "Zu erledigen" Aufgaben
- **🟠 In Arbeit** - Zeigt nur Etagen/Räume mit "In Arbeit" Aufgaben
- **🟢 Erledigt** - Zeigt nur Etagen/Räume mit erledigten Aufgaben
- **⬜ Nicht zutreffend** - Zeigt nur Etagen/Räume mit nicht zutreffenden Aufgaben

**Beispiel:** Du möchtest sehen, was noch zu erledigen ist → Klick auf "🔴 Zu erledigen" und nur Etagen/Räume mit offenen Aufgaben werden angezeigt!

### Restliche Aufgaben auf einmal setzen

**Auf Etagen-Ebene:**
Unterhalb jeder Etage findest du Buttons zum schnellen Setzen aller grauen Aufgaben der gesamten Etage:

- **🔴 Zu erledigen** - Alle grauen Aufgaben der Etage
- **🟠 In Arbeit** - Alle grauen Aufgaben der Etage
- **🟢 Erledigt** - Alle grauen Aufgaben der Etage

**Auf Raum-Ebene:**
In jedem Raum findest du kompakte Buttons (🔴 🟠 🟢) zum schnellen Setzen aller grauen Aufgaben nur in diesem Raum!

**Beispiel:** Im "Gäste WC" sind alle Aufgaben grau, aber du willst sie auf "Zu erledigen" setzen → Klick einfach auf 🔴 im Raum!

### Neue Etage hinzufügen

1. Klicke auf "➕ Neue Etage"
2. Gib einen Namen ein (z.B. "Keller")
3. Klicke auf "Speichern"

### Neuen Raum hinzufügen

1. Klicke auf "➕ Raum" bei der gewünschten Etage
2. Gib einen Namen ein (z.B. "Gästezimmer")
3. Klicke auf "Speichern"

### Neue Aufgabe für alle Räume hinzufügen

1. Klicke auf "➕ Aufgabe" bei der gewünschten Etage
2. Gib einen Namen ein (z.B. "Fenster putzen")
3. Die Aufgabe wird automatisch zu **allen Räumen** dieser Etage hinzugefügt!

### Bearbeiten

Klicke auf das ✏️ Symbol neben Etagen oder Räumen

### Löschen

Klicke auf das 🗑️ Symbol neben dem gewünschten Element

### Alles zurücksetzen

Klicke auf "🔄 Alles Zurücksetzen" um die Original-Daten wiederherzustellen

### Benutzername-Verwaltung

Beim ersten Besuch wirst du nach deinem Namen gefragt:

- Gib deinen Namen ein (z.B. "Anna" oder "Max")
- Der Name wird bei jedem Kommentar angezeigt
- Du kannst deinen Namen später jederzeit ändern (✏️ Button im Header)

**Wichtig:** Du kannst das initiale Namens-Modal nicht einfach wegklicken - du musst einen Namen eingeben!

Wenn du deinen Namen später änderst:

- ✅ Deine **bisherigen Kommentare** werden automatisch aktualisiert
- ✅ Es ist **keine neue Person** - nur eine Namensänderung
- ✅ Alle deine alten Kommentare gehören immer noch dir

**Beispiel:** Du hast als "Max" kommentiert, änderst deinen Namen zu "Maximilian" → Alle deine Kommentare werden jetzt als "Maximilian" angezeigt!

### Kommentare nutzen

1. **Ersten Besuch:** Gib deinen Namen ein (wird lokal gespeichert)
2. **Kommentare öffnen:** Klicke auf "💬 Kommentare" im Header
3. **Kommentar schreiben:** Text eingeben und Enter drücken oder ➤ Button klicken
4. **Eigenen Kommentar löschen:** Hover über deine Nachricht (rechts, lila), klicke auf ✕
5. **Namen ändern:** Klicke auf ✏️ neben deinem Namen im Header

**Hinweis:** Du kannst nur deine eigenen Kommentare löschen, nicht die von anderen!

## 🔐 Datenschutz & Sicherheit

### Ohne Firebase

- Alle Daten bleiben auf deinem Gerät
- Keine Verbindung zu externen Servern
- Völlig privat und offline-fähig
- Kommentare sind nur für dich sichtbar

### Mit Firebase

- Daten werden in Google Cloud gespeichert
- Jeder mit der URL kann die Daten und Kommentare sehen und bearbeiten
- Für private Nutzung: URL nicht teilen oder Authentication hinzufügen

## 🛠️ Anpassungen

### Standard-Daten ändern

Bearbeite die `initializeDefaultData()` Funktion in `index.html` (ca. Zeile 620)

### Farben anpassen

Ändere die CSS-Variablen im `<style>` Tag (ab Zeile 11)

### Status-Reihenfolge ändern

Bearbeite das `statusOrder` Array in der `toggleStatus()` Funktion (ca. Zeile 850)

## 📞 Support & Issues

Bei Problemen:

1. Prüfe die Browser Console (F12)
2. Schaue in [FIREBASE_SETUP.md](FIREBASE_SETUP.md) für Firebase-Probleme
3. Stelle sicher, dass JavaScript aktiviert ist

## 📄 Lizenz

Frei verwendbar für private und kommerzielle Zwecke.

## 🎉 Viel Spaß beim Organisieren!

Entwickelt mit ❤️ für effiziente Haushaltsführung.
