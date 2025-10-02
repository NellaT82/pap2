SKA-DAN – Sagsstyring (GitHub Pages pakke)

Filer:
- index.html  (kørsel på https://<user>.github.io/<repo>/ )
- sw.js       (service worker for PWA/offline caching – virker kun på Pages/https)
- README.txt  (denne)

Sådan deployer du på GitHub Pages:
1) Opret et repository og upload disse filer i roden.
2) Commit + push til branch 'main'.
3) Gå til Settings → Pages → vælg 'Deploy from a branch' → Branch: main / root → Save.
4) Vent et øjeblik. Din app ligger nu på: https://<user>.github.io/<repo>/

Tip:
- Hvis du ændrer filnavne eller lægger i en undermappe, skal stierne (./sw.js) følge med.
- Åbn siden på mobilen → browsermenu → 'Føj til startskærm'.
