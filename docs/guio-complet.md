# Guió complet · CANSAT-50

Text sencer per dir en veu alta, pantalla per pantalla. Parla en Pau, sol.

- **Entre claudàtors** hi ha el que fas (tecles, gestos, pauses). No es diu.
- El temps de cada pantalla és l'objectiu de la vista d'orador (tecla P). El text està calculat a 130 paraules/min i deixa marge per a pauses i la demo.
- No l'aprenguis de memòria paraula per paraula: aprèn-te **la primera frase i l'última** de cada pantalla. El mig, explica'l.
- **Recompte:** unes 1.250 paraules = 9 min 40 s parlats sobre 12 min 55 s (75 %, límit 90 %). El 25 % restant són pauses, la demo i els interactius (5 i 6). Només la 15 s'allarga uns 10 s.
- Les xifres són les de `data/dades.json`. Si en canvies una, canvia-la també aquí.

---

## 01 · Briefing · 0:40

[Entres amb la llauna a la mà. Silenci de 2 segons. L'aixeques.]

Això és un satèl·lit. O, si més no, això és el que volia que fos.

La meva pregunta de recerca és senzilla: es pot dissenyar i construir un satèl·lit amb menys de 50 euros?

Aquesta llauna és la meva resposta. Al final us diré si ho he aconseguit.

[→]

## 02 · CubeSats · 0:35

Fins fa poc, fer un satèl·lit era cosa d'agències espacials i de pressupostos de milions.

[→] Això va canviar el 1999. Dues universitats, Cal Poly i Stanford, van inventar el CubeSat: [→] un cub de 10 centímetres de costat i com a màxim 1,33 quilos.

[→] Com que la mida és estàndard, se'n poden llançar molts junts. Per això ara universitats i escoles tenen el seu satèl·lit.

Aquest va ser el meu punt de partida.

[→]

## 03 · Hipòtesi · 0:25

La meva hipòtesi tenia dues parts.

Primera: podré construir un prototip que funcioni de veritat.

Segona: aquest prototip no serà prou bo per sobreviure a l'espai.

[Assenyala les caselles.] Aquestes dues caselles queden buides. Les omplirem al final.

[→]

## 04 · El canó de Newton · 0:50

Però abans, què és un satèl·lit? Newton s'ho va imaginar amb un canó dalt d'una muntanya molt alta.

[→] Si dispara fluix, la bala cau a prop.

[→] Si dispara més fort, cau més lluny.

[→] I si dispara a uns 7,8 quilòmetres per segon, passa una cosa curiosa: la bala cau, però cau tan de pressa com la Terra es corba per sota seu. No arriba mai a terra. Això és una òrbita.

[→] Si encara va més ràpid, s'escapa.

Per tant, un satèl·lit no flota a l'espai. Està caient sense parar.

[→]

## 05 · La velocitat · 0:50

Què el fa caure? La gravetat. I què el fa girar? La força centrípeta. Doncs és la mateixa força.

[→] Si igualo la gravetat amb la força centrípeta,

[→] veig que la massa del satèl·lit surt a les dues bandes de l'equació, i es simplifica.

[→] Em queda que la velocitat és l'arrel de G per la massa de la Terra, partit pel radi. Només depèn de l'altura.

[→ Apareix l'animació.] Mireu: aquí tinc la meva llauna, de 103 grams, i l'Estació Espacial Internacional, que pesa uns 420.000 quilos. A la mateixa òrbita.

[Assenyala «Tots dos a 7,57 km/s».] Tots dos van a 7,57 quilòmetres per segon. Exactament igual.

[Arrossega la barra d'altitud cap a la dreta, fins a uns 2.000 km.] Si els pujo, tots dos van més lents, però continuen junts.

[Doble clic a la barra per tornar a 572,4 km.] La massa no importa. Només l'altura.

[→]

## 06 · Kepler · 0:40

D'aquí surt la tercera llei de Kepler: com més amunt és l'òrbita, més lent va el satèl·lit i més triga a fer una volta.

A l'òrbita que he triat per al meu satèl·lit, una volta dura 96 minuts.

[Agafa la bola taronja i arrossega-la a poc a poc cap a la dreta. Assenyala la taula.] Si allunyo el satèl·lit, mireu la taula: el radi creix, la velocitat baixa i els minuts per volta pugen.

[Deixa-la anar a l'extrem, on s'enganxa a GEO.] I a 35.786 quilòmetres d'altura triga 23 hores i 56 minuts, el mateix que la Terra a girar sobre si mateixa. Per això els satèl·lits geoestacionaris semblen quiets al cel.

[Doble clic a la franja: la bola torna a la missió del TR.]

[→]

## 07 · Subsistemes · 0:40

Ara, el meu satèl·lit. Tot satèl·lit té una càrrega útil, que és la seva missió, i una plataforma, que és tot el que la manté viva.

[→ →] El meu té estructura i ordinador de bord, [→] i la càrrega útil, que són els sensors.

[→ →] El que no té és energia pròpia ni ràdio. Tot passa pel cable USB.

Recordeu aquestes dues creus. Tornaran al final.

[→]

## 08 · Redisseny · 0:40

La idea inicial era fer un CubeSat. Però un CubeSat són sis peces que han d'encaixar perfectament, i jo no tenia ni impressora ni plànols.

Així que vaig canviar de format: el CanSat. És un satèl·lit de la mida d'una llauna de refresc, 66 per 115 mil·límetres.

[Posa la llauna física al costat de la pantalla.]

El vaig dissenyar de zero a OnShape, i vaig passar de sis peces a només dues.

[→]

## 09 · Impressió · 0:35

Imprimir-lo va durar 14 hores i 48 minuts.

[Dona la llauna al tribunal perquè la toquin.]

Es van gastar 93 grams de plàstic, però 38 eren suports que vaig haver de treure a mà després.

El xassís final pesa només 55 grams.

[→]

## 10 · El cervell · 0:45

El cervell és un ESP32, un microcontrolador amb wifi que costa menys de 14 euros.

[→] Parla amb els tres sensors per un bus que es diu I2C. La gràcia és que només calen dos cables de dades per a tots: cada sensor té la seva adreça, com un número de porta.

[→] Cada mig segon, l'ESP32 truca a cada porta i pregunta: què mesures?

[Deixa córrer l'animació. Assenyala l'MPU.] Però un d'ells, l'MPU6050, ja no contesta. Ara veureu per què.

[→]

## 11 · Demo en directe · 1:20

[Endolla el cable si no ho està. Clica «Connectar satèl·lit». Tria el port.]

Ara el connecto.

[Pausa fins que surten dades.]

Cada mig segon m'envia una línia amb el que mesura: temperatura, pressió i llum d'aquesta sala.

[Tapa el sensor de llum amb el dit.]

Tapo el sensor de llum… i mireu com cau gairebé a zero.

[Destapa. Agafa la canyeta i bufa.]

Ara bufo amb una canyeta… i la pressió puja.

[Deixa que la gràfica torni a baix.]

Això és exactament el que fa un satèl·lit de veritat: mesurar i enviar dades a terra. La diferència és que el meu les envia per cable.

> **Si no connecta en 10 segons:** clica «Reproduir gravació» i digues: *«El cable no ha volgut col·laborar. Us ensenyo una gravació, que fa exactament el mateix.»* Llavors explica la gràfica en lloc de fer els gestos.

[→]

## 12 · Resultats · 0:45

A casa vaig provar el sensor ambiental en tres llocs: la terrassa, a 8 graus; el menjador, a 22; i el lavabo amb la dutxa, a 32 graus i gairebé tota la humitat.

El de llum distingeix clarament entre 750 lux amb la llanterna al màxim, 45 amb la llanterna al mínim i 5 amb els llums apagats.

[Assenyala la pujada.] I la pressió respon: de 1.020 hPa en repòs a 1.130 hPa quan bufava a dins.

I l'MPU6050 es va cremar quan el vaig soldar.

[→]

## 13 · Simulació orbital · 0:55

Ara imaginem que el puc posar en òrbita. A quina altura?

Vaig triar que fes exactament 15 voltes al dia. Així, cada dia passa pel mateix lloc a la mateixa hora.

[Clica «Missió del TR».] Amb Kepler, això dona 572,4 quilòmetres d'altura. Una mica més amunt que l'Estació Espacial.

A aquesta altura aniria a 7,57 quilòmetres per segon. Són més de 27.000 quilòmetres per hora.

[Arrossega l'slider fins al GEO.] Si el pujo fins a l'òrbita geoestacionària, veieu que va molt més lent.

[Clica «Missió del TR» per tornar.]

[→]

## 14 · Finestra de comunicació · 0:40

Si fos allà dalt, només el podríem escoltar des de Catalunya mentre és per sobre de l'horitzó.

[Assenyala el triangle.] Amb trigonometria, una passada dura com a màxim 12 minuts i mig. Si només comptem quan és a més de 10 graus sobre l'horitzó, que és el realista, 8 minuts.

De mitjana, serien de 5 a 8 minuts per passada, unes 4 a 6 passades al dia.

[→]

## 15 · Combustible · 0:40 (+10 s pel desenvolupament)

I quant costaria pujar-lo? Cal un canvi de velocitat d'uns 9,8 quilòmetres per segon, comptant les pèrdues per l'aire i la gravetat.

[Assenyala la primera fórmula del quadre.] Per saber quant combustible cal, faig servir l'equació del coet de Tsiolkovski: el canvi de velocitat és l'impuls específic, per la gravetat, pel logaritme de la massa inicial partit per la final.

[Segona fórmula.] Si aïllo la relació de masses, em queda e elevat a 9.826,6 partit per 315 per 9,81. Això és e elevat a 3,18, que dona 24,05.

[Assenyala els blocs.] Vol dir que de cada 24 quilos que hi ha a la rampa, només un arriba a l'òrbita. La resta, el 95,8 %, és combustible.

[Tercera fórmula.] Per als meus 103 grams, amb pila inclosa: 0,103 per 23,05. Calen com a mínim 2,37 quilos de combustible. I això sense comptar el coet.

[→]

## 16 · Pressupost · 0:35

I la pregunta del títol. Tot el prototip ha costat 48,46 euros. Un euro i cinquanta-quatre per sota del límit.

[→] Però si substitueixo l'MPU cremat, me'n vaig a 57,45 euros. Amb 50 euros justos, o tinc un sensor o tinc l'altre.

[→]

## 17 · Què li falta · 0:45

Llavors, què li faltaria per anar a l'espai de veritat? Quatre coses.

[→] Energia: panells solars i bateries.

[→] Una ràdio, amb una antena capaç de parlar a més de 2.700 quilòmetres.

[→] Blindatge contra la radiació.

[→] I un material que aguanti. El PLA, el plàstic que he fet servir, s'estova a 45 graus. Per a l'espai no serveix.

[→]

## 18 · Veredicte · 0:35

Per tant, la resposta és no. Amb 50 euros no es pot anar a l'espai.

[Assenyala les caselles.] La hipòtesi es confirma: prototip, sí. Espai, no.

[→] Però sí que es pot construir un satèl·lit que pensa, mesura i transmet com un de veritat, i calcular exactament què li faltaria per arribar-hi.

[Pausa. Mira el tribunal.]

Moltes gràcies. Estic a punt per a les vostres preguntes.

---

## Si vas tard

| Rellotge a la vista d'orador | Què retalles |
|---|---|
| +30 s | A la 6, digues només la primera i l'última frase. |
| +60 s | Salta la 9 (**9 + Enter** → **10**) i explica la impressió en una frase a la 8. |
| +90 s | A la 14, digues només «de 5 a 8 minuts per passada». A la 13 i a la 5, no moguis l'slider. A la 6, no arrosseguis la bola. |
