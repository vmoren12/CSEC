# CSEC · Relacions a l'aula

Eines digitals per aplicar i analitzar el qüestionari sociomètric **CESC** (*Conducta i Experiències Socials a Classe*) a secundària. Són gratuïtes, de codi obert i les pot instal·lar qualsevol centre.

### ▶ [Obre l'app d'anàlisi CSEC](https://vmoren12.github.io/CSEC/)

`https://vmoren12.github.io/CSEC/` · No cal instal·lar res: funciona al navegador i les dades no surten de l'ordinador.

> **Avís d'autoria.** CSEC **no és una eina oficial** dels autors del CESC ni està avalada per ells. L'ha digitalitzada, amb l'ajuda de la intel·ligència artificial, **Víctor Moreno de la Torre**, psicòleg i orientador educatiu. Reprodueix el qüestionari CESC de **Jordi Collell i Carme Escudé**, en manté intacte el sistema de correcció i el complementa. El nom CSEC s'ha triat per distingir-la de l'instrument original.

---

## Què inclou

| Peça | Per a què serveix | On funciona |
|---|---|---|
| **CSEC · app d'anàlisi** (`index.html`) | Carrega les respostes i genera el sociograma, l'estatus sociomètric, els perfils, la fiabilitat i un informe imprimible. | Qualsevol navegador. Publicada a [vmoren12.github.io/CSEC](https://vmoren12.github.io/CSEC/). |
| **CSEC Recollida** (`apps-script/`) | L'alumnat respon el qüestionari en línia (tauleta, ordinador o mòbil). El docent controla la sessió i descarrega les dades. | Google Workspace del centre (Apps Script + Full de càlcul). |
| **Plantilles** (`plantilles/`) | Fulls de càlcul per passar a mà les respostes recollides en paper. | Excel, Google Sheets o LibreOffice. |
| **Exemple** (`exemples/`) | Un grup fictici de 25 alumnes per provar l'app. | — |

La recollida i l'anàlisi són independents: es pot passar el qüestionari en paper i fer servir només l'app d'anàlisi.

```
CSEC/
├─ index.html                  App d'anàlisi CSEC (un sol fitxer)
├─ README.md
├─ LICENSE                     MIT (codi)
├─ apps-script/
│  ├─ Code.gs                  Servidor de CSEC Recollida
│  ├─ Index.html               Pàgines de l'alumnat i del docent
│  └─ appsscript.json          Configuració del projecte (opcional)
├─ plantilles/
│  ├─ Plantilla CESC original.xlsx
│  └─ Plantilla CSEC ampliat.xlsx
└─ exemples/
   └─ Exemple 1r ESO A (dades simulades).xlsx
```

---

## Guia ràpida per a centres

Tria el camí que s'adapti al vostre centre. Tots dos fan servir la mateixa app d'anàlisi.

| Camí | Què cal fer | Temps |
|---|---|---|
| **A. Qüestionari en paper** | Res a instal·lar. Imprimiu els instruments des de l'app, passeu les respostes a la plantilla i carregueu-la a l'app. | 0 minuts |
| **B. Qüestionari en línia** | Instal·lar CSEC Recollida al Google Workspace del centre (secció 2). | Uns 10 minuts, una sola vegada |

### Abans de començar (camí B)

- [ ] Un **compte Google del centre** (Google Workspace for Education) amb permís per crear fulls de càlcul i scripts. Si l'administrador del domini ha bloquejat Apps Script, demaneu-li que l'habiliti.
- [ ] Decidir **qui serà el responsable** de la instal·lació: el full de càlcul i les dades quedaran al seu Drive. Recomanem un compte institucional (per exemple, el del departament d'orientació), no un de personal.
- [ ] Pensar una **clau del docent** d'almenys 8 caràcters i decidir amb quins docents es compartirà.
- [ ] Tenir a mà l'adreça de l'app d'anàlisi: `https://vmoren12.github.io/CSEC/`.

### Resum dels passos (camí B)

1. Crear un full de càlcul de Google i obrir **Extensions > Apps Script** ([secció 2, passos 1-2](#2-csec-recollida-qüestionari-en-línia)).
2. Copiar-hi els tres fitxers de la carpeta [`apps-script/`](apps-script/) ([secció 2, passos 3-4](#2-csec-recollida-qüestionari-en-línia)).
3. Recarregar el full i, al menú **CSEC**, configurar la clau del docent i l'adreça de l'app d'anàlisi ([secció 2, passos 5-6](#2-csec-recollida-qüestionari-en-línia)).
4. Publicar l'aplicació web i copiar l'adreça `/exec` ([secció 2, pas 7](#2-csec-recollida-qüestionari-en-línia)).
5. Fer una prova amb una sessió de 2 o 3 alumnes ficticis ([comprovació final](#comprovació-final)).
6. Compartir l'adreça `/exec` i la clau amb els docents que passaran el qüestionari.

---

## 1. App d'anàlisi CSEC

### Fer-la servir

1. Obre l'adreça de l'app: [`https://vmoren12.github.io/CSEC/`](https://vmoren12.github.io/CSEC/).
2. Prem **Carregar fitxer** i tria l'Excel o el CSV amb les respostes. També pots provar-la amb **dades d'exemple**.
3. Tria el mode d'anàlisi a la part superior:
   - **CESC original:** càlculs idèntics al full de correcció oficial.
   - **Ampliat:** les correccions i els afegits de CSEC (vegeu la secció «Mètode»).
4. Recorre les seccions: Resum, Sociograma, Alumnes, Estatus i perfils, Matriu i Qualitat.
5. A **Informe**, imprimeix-lo o desa'l en PDF, amb noms o només amb números.

Les dades es processen **només al navegador**: no s'envien ni es desen enlloc.

### Tenir-ne una còpia pròpia (opcional)

Qualsevol centre pot fer servir directament l'adreça pública. Si preferiu tenir l'app en un espai vostre (per exemple, per fixar-ne una versió o adaptar-la):

1. Amb un compte de GitHub, entra a [github.com/vmoren12/CSEC](https://github.com/vmoren12/CSEC) i prem **Fork** (crea una còpia al teu compte).
2. Al teu repositori, ves a **Settings > Pages**.
3. A **Source**, tria **Deploy from a branch**, branca `main` i carpeta `/ (root)`. Desa.
4. Al cap d'un o dos minuts, l'app es podrà obrir a `https://EL-TEU-USUARI.github.io/CSEC/`.

També es pot descarregar l'arxiu `index.html` (**Code > Download ZIP**) i obrir-lo directament amb el navegador, o penjar-lo a la intranet del centre. Cal connexió a internet perquè carrega les tipografies i dues biblioteques (D3 i SheetJS) des de CDN.

---

## 2. CSEC Recollida (qüestionari en línia)

### Instal·lació (uns 10 minuts, una vegada per centre)

1. **Crea el full de càlcul.** Amb un compte del centre, a Google Drive: **Nou > Full de càlcul de Google**. Posa-li un nom com ara «CSEC Recollida».
2. **Obre Apps Script.** Al full, menú **Extensions > Apps Script**.
3. **Enganxa el codi.** Obre cada fitxer a GitHub, prem el botó **Copy raw file** (icona de dues fulles, a dalt a la dreta del fitxer) i enganxa'l a l'editor:
   - Al fitxer `Code.gs`, esborra el que hi hagi i enganxa-hi el contingut de [`apps-script/Code.gs`](apps-script/Code.gs).
   - Prem **+ > HTML**, anomena el fitxer exactament `Index` (sense `.html`, l'editor ja l'afegeix) i enganxa-hi el contingut de [`apps-script/Index.html`](apps-script/Index.html).
   - Desa (icona del disquet o `Ctrl + S`).
4. **Configuració del projecte (opcional, recomanat).**
   - A l'engranatge **Configuració del projecte**, marca **Mostra el fitxer de manifest «appsscript.json» a l'editor**.
   - Substitueix-ne el contingut pel de [`apps-script/appsscript.json`](apps-script/appsscript.json).
   - Això fixa la zona horària Europe/Madrid perquè les hores de les sessions surtin bé.
5. **Configura la clau del docent.**
   - Torna al full i recarrega'l: apareixerà el menú **CSEC**.
   - Tria **CSEC > Configurar la clau del docent** i escriu una clau d'almenys 8 caràcters.
   - Google demanarà autoritzar l'script. Si surt «Google no ha verificat aquesta aplicació», tria **Configuració avançada > Ves a … (no segur)**. És normal en scripts propis.
6. **Enllaça l'app d'anàlisi.** Tria **CSEC > Adreça de l'app d'anàlisi CSEC** i enganxa-hi `https://vmoren12.github.io/CSEC/` (o l'adreça de la vostra còpia). Així el tauler mostrarà el botó «Obrir CSEC».
7. **Publica l'aplicació web.** A l'editor: **Implementa > Implementació nova > Aplicació web**.
   - **Executa com a:** Jo.
   - **Qui hi té accés:**
     - **Qualsevol usuari**, si l'alumnat no té compte del centre (és el més habitual a 1r d'ESO).
     - **Qualsevol usuari de [domini del centre]**, si l'alumnat entra amb el compte del centre. Aquesta opció és imprescindible per al mode d'identificació «Compte Google».
   - Prem **Implementa** i copia l'adreça que acaba en `/exec`.

No cal executar cap funció a mà: el menú es crea sol en recarregar el full, i l'autorització del pas 5 serveix també per a l'aplicació web. Si el menú no apareix, a l'editor tria la funció `onOpen`, prem **Executa** i recarrega el full.

### Comprovació final

Abans de fer-la servir amb un grup real, feu una prova de 5 minuts:

1. Al full, tria **CSEC > Estat de la configuració**: ha d'indicar que hi ha clau i mostrar l'adreça de l'app d'anàlisi.
2. Obre l'adreça `/exec` en una finestra d'incògnit, prem **Soc docent** i entra amb la clau.
3. Crea una **Nova sessió** de prova amb tres alumnes ficticis, per exemple:
   ```
   1; Prova U; N
   2; Prova Dos; F
   3; Prova Tres; A
   ```
4. Des d'un mòbil, escaneja el QR i respon com a «Prova U». Comprova que el tauler el marca com a acabat.
5. Tanca la sessió, descarrega l'Excel i carrega'l a l'[app d'anàlisi](https://vmoren12.github.io/CSEC/).
6. Esborra la sessió de prova des del tauler.

Si tot funciona, ja podeu compartir l'adreça `/exec` i la clau amb els docents.

### Una sola adreça per a tothom

- **Alumnat:** l'adreça `/exec`, o el codi QR que es projecta a cada sessió.
- **Docents:** la mateixa adreça. A la part inferior de la pantalla d'entrada hi ha l'enllaç **Soc docent**, que porta al tauler (`/exec?docent`). El tauler demana la clau, de manera que un alumne no hi pot entrar encara que hi faci clic.

### Opcions del menú CSEC (al full de càlcul)

| Opció | Què fa |
|---|---|
| Configurar la clau del docent | Crea o canvia la clau. Es desa xifrada. |
| Correus de docents autoritzats | Aquests docents entren al tauler sense clau (només si l'app es publica per al domini del centre). |
| Adreça de l'app d'anàlisi CSEC | L'enllaç del botó «Obrir CSEC». |
| Activar l'esborrat automàtic | Cada nit s'esborren les sessions de més de 30 dies. |
| Esborrar ara les sessions antigues | Fa l'esborrat al moment. |
| Estat de la configuració | Mostra si hi ha clau i les adreces. |

### Actualitzar el codi

Les novetats es publiquen en aquest repositori (vegeu l'historial de [commits](https://github.com/vmoren12/CSEC/commits/main)). Per actualitzar, enganxa el codi nou de `Code.gs` i `Index` i desa. Després fes **Implementa > Gestiona les implementacions > llapis > Versió: nova versió > Implementa**. L'adreça es manté.

---

## 3. Flux de treball a l'aula

1. **Crea la sessió.** Al tauler, prem **Nova sessió** i tria:
   - el grup;
   - la versió: **CESC original** (12 preguntes, uns 20 minuts) o **CSEC ampliat** (19 preguntes, uns 30 minuts, amb autoinforme opcional);
   - la manera d'identificar l'alumnat: **codi personal** (recomanat), **només el nom** o **compte Google**;
   - el ritme: **lliure**, o **sincronitzat** (el docent obre cada pregunta i tothom avança alhora, com al protocol en paper).

   Després enganxa la llista d'alumnes, un per línia: `Número; Nom; gènere (N, F o A)`.
2. **Reparteix els codis.** Amb l'opció de codi personal, imprimeix les **targetes**, retalla-les i dona'n una a cada alumne. Recull-les en acabar.
3. **Projecta l'accés.** L'alumnat escaneja el QR, toca el seu nom i escriu el codi personal. Triga menys de 30 segons.
4. **Segueix el progrés.** El tauler mostra qui ha acabat, qui està responent i qui no ha entrat. Si un alumne canvia de dispositiu, **Reiniciar** el deixa tornar a entrar.
5. **Tanca i descarrega.** Prem **Tancar la sessió** i **Descarregar per a CSEC (.xlsx)**.
6. **Analitza.** Obre CSEC, ves a **Dades > Carregar fitxer** i tria el fitxer descarregat.

Si el navegador no deixa descarregar des del tauler, obre el **Full de càlcul** i fes **Fitxer > Baixa > Microsoft Excel**. L'app ignora les columnes de control (les que comencen per `_`).

### Aplicació en paper

1. Des de l'app CSEC, a **Instruments**, descarrega el **full de respostes** i el **protocol d'aplicació**.
2. Passa les respostes a la **plantilla** (`plantilles/`), una fila per alumne.
3. Carrega la plantilla a l'app.

També es pot carregar directament l'**Excel oficial del CESC** (full «Entrar Dades»).

---

## Format de les dades

Una fila per alumne. Els noms de les columnes han de ser aquests:

| Columna | Contingut | Obligatòria |
|---|---|---|
| `Num` | Número de llista. És el que fan servir els companys per triar-lo. | Sí |
| `Nom` | Nom de l'alumne. Cal escriure'l també per als absents: una fila sense nom ni respostes s'ignora. | Recomanada |
| `Gènere` | `N` noi, `F` noia, `A` altre o no binari. | No |
| `P1_1` … `P12_3` | Els tres números escrits a cada ítem del CESC. En blanc si no hi ha resposta; `0` si l'alumne ha indicat «ningú». També s'accepta el nom exacte del company. | Sí |
| `P13_1` … `P19_3` | Ítems de la versió ampliada. | Només ampliat |
| `A1` … `A4` | Autoinforme, amb valors de 0 a 3. | Només ampliat |

S'accepten fitxers XLSX, CSV (separats per punt i coma, coma o tabulador) i l'Excel oficial del CESC.

---

## Versions del qüestionari

**CESC original (ítems 1-12)**, de Collell i Escudé:
- Em cau bé · No em cau bé
- Fa córrer rumors · Ajuda els altres · Dona empentes · No deixa participar · Anima els altres · Insulta
- A qui donen empentes? · A qui insulten o ridiculitzen? · A qui no deixen participar?
- Els meus amics i amigues

**Ampliació CSEC (ítems 13-19 i autoinforme):**

| Ítem | Què aporta |
|---|---|
| 13. Defensa els altres | Rol de defensor (Salmivalli et al., 1996). |
| 14. Riu o fa costat a qui molesta | Rols de reforçador i assistent. |
| 15. Molesta pel mòbil o les xarxes | Ciberagressió. |
| 16. A qui molesten pel mòbil o les xarxes? | Cibervictimització. |
| 17. Sovint està sol o sola | Aïllament, separat de l'exclusió activa. |
| 18. Té influència al grup | Popularitat percebuda (Cillessen i Rose, 2005). |
| 19. Faria un treball en grup amb | Criteri de tasca, útil per formar equips. |
| A1-A4 | Victimització i cibervictimització autoinformades, pertinença al grup i disposició a demanar ajuda. |

Les dades de la versió ampliada també es poden analitzar en mode CESC original, perquè els 12 primers ítems són idèntics.

---

## Mètode

**Mode CESC original.** Reprodueix el full de correcció oficial:
- Nominacions rebudes per ítem.
- Dimensions compostes:
  - agressivitat relacional = (rumors + no deixa participar) / 2;
  - agressivitat total = relacional + física + verbal;
  - prosocialitat = (ajuda + anima) / 2;
  - victimització total = física + verbal + relacional.
- Puntuació z dins del grup, amb desviació típica mostral. Una dimensió és destacada amb z > 1.
- Estatus sociomètric: popular, rebutjat, ignorat, controvertit o normatiu, amb els mateixos criteris que l'Excel.

**Mode ampliat:**
- **Proporcions:** les nominacions es divideixen pel nombre de companys que han respost cada ítem, de manera que les absències i els ítems en blanc no rebaixen les puntuacions.
- **Doble criteri:** una dimensió és destacada amb z ≥ 1 i, a més, si l'alumne rep més nominacions de les esperables per atzar (prova binomial exacta, p < 0,05). Si només compleix un dels dos criteris, queda «a observar».
- **Neteja:** es descarten les autonominacions i els números repetits.
- **Estatus:** mètode de Coie, Dodge i Coppotelli (1982).

**Anàlisis complementàries (tots dos modes):**
- **Xarxa:** reciprocitat, densitat, subgrups (algorisme de Louvain), modularitat i homofília de gènere (índex de Coleman).
- **Fiabilitat:** acord entre companys amb el mètode de les dues meitats (300 particions i correcció de Spearman-Brown) i alfa de Cronbach.

Aquestes anàlisis no modifiquen els resultats del mode CESC original.

**Verificació.** El mode CESC original s'ha contrastat amb el full oficial de correcció recalculat amb les mateixes dades. En 5.846 comparacions (recomptes, puntuacions z, marques X i estatus) de quatre grups simulats no hi ha cap diferència. CSEC Recollida s'ha provat amb un simulador dels serveis de Google:
- 60 comprovacions de seguretat i de lògica;
- un flux complet amb alumnat i docent en navegador, en què les 139 respostes introduïdes coincideixen exactament amb les del fitxer exportat.

---

## Seguretat i protecció de dades

- **App d'anàlisi:** treballa només al navegador; no envia ni desa cap dada.
- **CSEC Recollida:** les dades es queden al Google Workspace del centre, en el full de càlcul que el centre crea i controla.
- **Accés del docent:**
  - Clau desada com a resum criptogràfic amb sal.
  - Bloqueig de 10 minuts després de 5 intents fallits.
  - Sessió del docent amb caducitat de 6 hores.
  - Totes les funcions del tauler es comproven al servidor.
- **Accés de l'alumnat:**
  - Codi personal de 4 xifres, amb bloqueig després de 5 intents fallits.
  - Cada resposta va signada (HMAC) i lligada al dispositiu, de manera que ningú no pot respondre per un altre.
- **Durada de les dades:** les sessions es tanquen soles al cap de 12 hores. Es poden esborrar des del tauler o automàticament al cap de 30 dies.
- **Responsabilitat del centre:** recomanem informar les famílies segons el protocol del centre, guardar els fitxers i informes en espais d'accés restringit i esborrar-los quan ja no siguin necessaris.

---

## Ús responsable

- Els resultats recullen la **percepció del grup** en un moment concret. **No són un diagnòstic** i no s'han de fer servir per etiquetar cap alumne.
- Cal contrastar-los sempre amb l'observació, les entrevistes i la informació de l'equip docent.
- Si hi ha indicis d'assetjament, cal seguir el protocol del Departament d'Educació i del centre.

---

## Preguntes freqüents

**Poden respondre dos grups alhora?** Sí. Cada sessió té el seu codi, el seu enllaç i la seva pestanya, i dos docents poden portar sessions diferents al mateix temps. Tots els docents veuen totes les sessions, així que convé posar noms de grup clars. Per a més de tres grups simultanis, és millor esglaonar-los uns minuts.

**Hi pot haver autonominacions?** El protocol del CESC no les permet. Si n'apareix alguna en dades de paper:
- el mode CESC original la compta igual que l'Excel oficial i l'assenyala com a incidència;
- el mode ampliat la descarta;
- CSEC Recollida no la permet.

**Cal el fitxer `appsscript.json`?** No és imprescindible. Garanteix la zona horària correcta.

**Cal executar l'script abans d'implementar-lo?** No. Vegeu la secció d'instal·lació.

**Funciona sense connexió?** Si es perd la connexió, les respostes es reintenten automàticament. Si l'alumne recarrega la pàgina, continua on ho havia deixat.

---

## Limitacions conegudes

- **Mida del grup:** pensat per a grups de fins a 35 alumnes, com el CESC original.
- **Descàrrega des del tauler:** alguns navegadors poden bloquejar-la dins de l'aplicació web de Google. En aquest cas, descarrega el fitxer des del full de càlcul.
- **Mode «Compte Google»:** cal publicar l'aplicació per al domini del centre i que la llista inclogui el correu de cada alumne.

---

## Llicència i crèdits

- **Codi:** llicència MIT (vegeu `LICENSE`).
- **Continguts propis** (ítems 13-19, autoinforme, textos, informes i documentació): llicència [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ca).
- **Qüestionari CESC i sistema de correcció:** obra de **Jordi Collell i Carme Escudé**. Aquest projecte no és oficial ni està vinculat als autors.

**Autoria de CSEC:** Víctor Moreno de la Torre, psicòleg i orientador educatiu. Digitalització feta amb l'ajuda de la intel·ligència artificial.

### Referències

- Blondel, V. D., Guillaume, J.-L., Lambiotte, R. i Lefebvre, E. (2008). Fast unfolding of communities in large networks. *Journal of Statistical Mechanics*, P10008.
- Cillessen, A. H. N. i Rose, A. J. (2005). Understanding popularity in the peer system. *Current Directions in Psychological Science*, 14(2), 102-105.
- Coie, J. D., Dodge, K. A. i Coppotelli, H. (1982). Dimensions and types of social status: A cross-age perspective. *Developmental Psychology*, 18(4), 557-570.
- Coleman, J. S. (1958). Relational analysis: The study of social organizations with survey methods. *Human Organization*, 17(4), 28-36.
- Collell, J. i Escudé, C. *CESC: Conducta i Experiències Socials a Classe*. Qüestionari, protocol d'aplicació i full de correcció.
- Rubin, K. H., Coplan, R. J. i Bowker, J. C. (2009). Social withdrawal in childhood. *Annual Review of Psychology*, 60, 141-171.
- Salmivalli, C., Lagerspetz, K., Björkqvist, K., Österman, K. i Kaukiainen, A. (1996). Bullying as a group process: Participant roles and their relations to social status within the group. *Aggressive Behavior*, 22(1), 1-15.
