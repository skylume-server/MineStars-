MINESTARS – Android Studio + Multiplayer szerver

1) Android: File > Open > MineStars mappa > Gradle Sync > Run ▶
   APK: Build > Build APK(s) -> app/build/outputs/apk/debug/app-debug.apk
   A 3D motor saját WebGL (nincs külső könyvtár, nem kell three.js!). A modellek előre
   átkonvertálva vannak: app/src/main/assets/www/meshes.js (pályaelemek + chibi hősök).

2) Multiplayer szerver (GitHub + Render)
   - Töltsd fel a MineStars mappa tartalmát GitHubra.
   - render.com > New > Blueprint (render.yaml) vagy Web Service: Root Directory: server,
     Build: npm install, Start: node server.js
   - Játékban: Settings > Server URL = wss://NEVED.onrender.com, lobby: 🌐 Online
   - Ha a játéklogikát módosítod: cd server && node sync-core.js

3) Modellek újrakonvertálása (opcionális): tools/convert.py (FBX -> meshes.js, Python + Pillow)

4) Licenc: a chibi csomagból csak a wizard/knight/cleric/ranger CC0 (ingyenes). A többi hős "paid".

5) Új hősök (bravos_game_br csomag): Nova, Raven, Lilac, Pixel, Blu, Kai – a modellek csontváz nélküliek voltak,
   ezért tools/humans.py testrészekre bontja őket (fej, törzs, 2 kar, 2 láb) és a játék ezeket animálja.
   Ellenőrizd, hogy a csomag licence engedi-e a játékban való használatot és terjesztést.
6) Party: Barátok/Team menü -> Meghívás (kód alapján). Elfogadás után mindketten ott álltok a lobbyban,
   a party vezetője indítja az Online meccset, a party tagjai egy csapatban vannak (nincs saját sebzés).
   Szerver nélkül (Settings > Server URL üres) a party nem működik.
