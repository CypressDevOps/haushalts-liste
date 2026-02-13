# 🔥 Firebase Setup Anleitung

Um die Echtzeit-Synchronisation zu aktivieren, musst du ein kostenloses Firebase-Projekt erstellen.

## Schritt 1: Firebase Projekt erstellen

1. Gehe zu [Firebase Console](https://console.firebase.google.com/)
2. Klicke auf **"Projekt hinzufügen"**
3. Gib einen Namen ein (z.B. "Haushalts-Liste")
4. Deaktiviere Google Analytics (nicht notwendig)
5. Klicke auf **"Projekt erstellen"**

## Schritt 2: Web-App registrieren

1. Wähle **Web-App** (</> Icon)
2. Gib einen App-Namen ein (z.B. "Haushalts-Liste")
3. **Firebase Hosting NICHT aktivieren** (nutzen wir Vercel)
4. Klicke auf **"App registrieren"**

## Schritt 3: Firebase Config kopieren

Du siehst jetzt einen Code-Block wie diesen:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDfH....",
  authDomain: "haushalts-liste-xxxx.firebaseapp.com",
  projectId: "haushalts-liste-xxxx",
  storageBucket: "haushalts-liste-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef",
};
```

**Kopiere diese Werte!**

## Schritt 4: Firestore aktivieren

1. Gehe im linken Menü zu **"Firestore Database"**
2. Klicke auf **"Datenbank erstellen"**
3. Wähle **"Im Testmodus starten"** (für Development)
4. Wähle eine Region (Europa z.B. `europe-west3`)
5. Klicke auf **"Aktivieren"**

## Schritt 5: Sicherheitsregeln anpassen

Gehe zu **"Regeln"** und ersetze den Code mit:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Haushalts-Daten (Etagen, Räume, Aufgaben, Status)
    match /haushaltsListe/data {
      allow read, write: if true;
    }

    // Kommentare/Chat
    match /haushaltsListe/comments {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Wichtig**: Diese Regeln sind nur für Development! Sie erlauben jedem mit der URL Zugriff. Für Production solltest du Authentication hinzufügen.

Klicke auf **"Veröffentlichen"**

## Schritt 6: Config in index.html einfügen

Öffne `index.html` und ersetze diese Zeilen (ca. Zeile 490-496):

```javascript
const firebaseConfig = {
  apiKey: "DEINE_API_KEY",
  authDomain: "DEIN_PROJEKT.firebaseapp.com",
  projectId: "DEIN_PROJEKT_ID",
  storageBucket: "DEIN_PROJEKT.appspot.com",
  messagingSenderId: "DEINE_SENDER_ID",
  appId: "DEINE_APP_ID",
};
```

Mit deinen **echten Werten** aus Schritt 3!

## Schritt 7: Testen

1. Öffne die Seite in deinem Browser
2. Öffne die **Developer Console** (F12)
3. Du solltest sehen: `✅ Firebase erfolgreich verbunden`
4. Mache eine Änderung (z.B. Status ändern)
5. Du solltest sehen: `✅ Daten in Firebase gespeichert`

## Schritt 8: Multi-User Test

1. Öffne die Seite in einem zweiten Browser oder Inkognito-Tab
2. Mache eine Änderung (z.B. Status ändern)
3. Die Änderung sollte **automatisch** im anderen Tab erscheinen! 🎉
4. **Teste die Kommentar-Funktion:**
   - Gib im ersten Tab einen Namen ein
   - Schreibe ein Kommentar
   - Im zweiten Tab (unter anderem Namen) sollte der Kommentar sofort erscheinen
   - Jeder kann nur seine eigenen Kommentare löschen

## Troubleshooting

**Fehler: "Firebase not configured"**

- Stelle sicher, dass du die Firebase Config korrekt eingefügt hast
- Prüfe, ob alle Werte korrekt sind (keine "DEINE\_..." Platzhalter mehr)

**Fehler: "Missing or insufficient permissions"**

- Prüfe die Firestore Sicherheitsregeln (Schritt 5)
- Stelle sicher, dass `allow read, write: if true;` gesetzt ist

**Keine Echtzeit-Updates**

- Öffne die Browser Console und prüfe auf Fehlermeldungen
- Stelle sicher, dass beide Tabs die gleiche URL haben
- Prüfe die Netzwerk-Tab für Firestore-Verbindungen

## Ohne Firebase nutzen

Die App funktioniert auch **ohne Firebase** weiter!

- Daten werden dann nur im **Local Storage** gespeichert
- Keine Synchronisation zwischen Geräten
- Perfekt für persönliche Nutzung auf einem Gerät

## Kosten

Firebase ist für kleine Projekte **völlig kostenlos**:

- 1 GB Firestore Storage
- 50.000 Reads pro Tag
- 20.000 Writes pro Tag

Das reicht für mehrere Jahre Nutzung! 🚀
