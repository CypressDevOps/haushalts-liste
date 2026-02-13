# 🏠 Haushalts-Liste

Eine moderne, interaktive Web-App zur Verwaltung von Haushaltsaufgaben mit Echtzeit-Synchronisation.

## ✨ Features

### 📱 Mobile-Optimiert

- Perfekt für iPhone 11 Pro, iPhone 16 und alle anderen Smartphones
- Touch-optimierte Buttons und Bedienung
- Responsive Design für alle Bildschirmgrößen

### 🎨 4 Aufgaben-Status

- 🔴 **Rot** = Nicht erledigt
- 🟠 **Orange** = Am Aufräumen
- 🟢 **Grün** = Erledigt
- ⬜ **Grau** = Nicht zutreffend
- 🎯 **Intelligente Auswahl:** Klicke auf einen Status und wähle direkt den gewünschten Zustand

### ⚡ Dynamische Verwaltung

- ➕ Etagen hinzufügen und bearbeiten
- ➕ Räume pro Etage hinzufügen
- ➕ Aufgaben für alle Räume einer Etage gleichzeitig erstellen
- ✏️ Alles ist editierbar
- 🗑️ Etagen, Räume und einzelne Aufgaben löschen
- 🔄 Reset-Button zum Zurücksetzen aller Daten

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

- 🔴 **Rot** - Nicht erledigt
- 🟠 **Orange** - Am Aufräumen
- 🟢 **Grün** - Erledigt
- ⬜ **Grau** - Nicht zutreffend

Du kannst von jedem Status direkt zu jedem anderen Status springen - perfekt um schnell den richtigen Status zu setzen!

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
