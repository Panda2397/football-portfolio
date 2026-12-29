# Harry Yue’s football portfolio
This is an exported, working Three.js project. The editable source is in docs/ and must be tracked in Git. No build step or npm install is needed.
- docs/index.html contains CSS, sidebar, dialog and résumé template. Keep the three résumé projects (Riichi Mahjong Commentary System, AI Traffic Flow Prediction, Mental Health Support App) and OOCL internship accurate.
- docs/game.js contains the procedural stadium, players, camera, pointer raycasting, scoreboard, shot timing, dialog transitions and CPU renderer. Preserve the behind-goal view, click/tap aiming, practice shots, slide-in and slide-out, and access after saves and misses.
- docs/three.js and docs/LICENSE are vendored Three.js. Leave those intact.
- dev.js serves an explicit file list. Update it if you add files or split modules.
- Run npm test for syntax checks and npm run dev for preview. Verify a save, a miss, practice mode and panel closing. Check desktop and phone layouts when browser tools are available.
- The owner is learning. Explain key decisions briefly. React, TypeScript, Vite and React Three Fiber are potential future migration options. Preserve the working vanilla version unless asked to migrate.
