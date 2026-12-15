/* Notes de l'orador · 3-5 frases clau per pantalla · ritme 130 paraules/min · total ≤ 90 % del temps.
   «gest» = acció física o de teclat. La comprovació de paraules és a tools/genera_notes.py (escriu docs/notes-orador.md) */
window.NOTES = {
  1: { gest: "Aixeca la llauna. Pregunta a la sala i compta mans amb la tecla +.", t: [
    "Això és un satèl·lit. O això volia ser.",
    "La meva pregunta de recerca: es pot dissenyar i construir un satèl·lit amb menys de 50 euros?",
    "Abans de començar, aixequeu la mà: qui creu que sí que es pot?",
    "Al final de la presentació, tornarem a aquesta votació."] },
  2: { gest: "Avança els tres punts de la línia de temps.", t: [
    "Fins fa poc, fer satèl·lits era cosa d'agències i de pressupostos milionaris.",
    "El 1999, Cal Poly i Stanford van crear el CubeSat: un cub de 10 centímetres.",
    "Com que la mida està estandarditzada, universitats i escoles poden posar satèl·lits en òrbita.",
    "Aquest és el meu punt de partida."] },
  3: { gest: "Assenyala les dues caselles buides.", t: [
    "La meva hipòtesi tenia dues parts.",
    "Sí: podré construir un prototip que funcioni.",
    "No: no serà prou bo per sobreviure a l'espai.",
    "Aquestes caselles queden buides fins al final."] },
  4: { gest: "Quatre clics: cada trajectòria es dibuixa.", t: [
    "Per entendre un satèl·lit, Newton va imaginar un canó dalt d'una muntanya.",
    "Si dispara fluix, la bala cau a prop. Més fort, cau més lluny.",
    "A uns 7,8 km per segon, la bala cau tan de pressa com la Terra es corba: no toca mai terra. Això és una òrbita.",
    "Més ràpid encara, s'escapa.",
    "Un satèl·lit no flota: cau sense parar."] },
  5: { gest: "Tres clics: igualtat, la m es ratlla, resultat.", t: [
    "La gravetat és justament la força centrípeta que corba la trajectòria.",
    "Si les igualo, la massa del satèl·lit surt a les dues bandes i s'anul·la.",
    "Queda v igual a l'arrel de GM partit per r: només depèn de l'altura.",
    "La meva llauna i un satèl·lit d'una tona, a la mateixa altura, van igual de ràpid."] },
  6: { gest: "Assenyala la franja: el GEO és lluny.", t: [
    "Del període en surt la tercera llei de Kepler: com més amunt, més lent.",
    "A la meva òrbita, 96 minuts per volta.",
    "A 35.786 km, un dia sencer: per això els satèl·lits geoestacionaris semblen quiets al cel."] },
  7: { gest: "Cinc clics: tres en verd i dos en gris.", t: [
    "Un satèl·lit té una càrrega útil, que és la missió, i una plataforma que la manté viva.",
    "El meu prototip té l'estructura, l'ordinador de bord i els sensors.",
    "No té ni energia pròpia ni ràdio: tot passa pel cable USB.",
    "Recordeu aquests dos grisos: tornaran al final."] },
  8: { gest: "Mostra la llauna física al costat del pla.", t: [
    "Volia fer un CubeSat, però eren 6 peces i no tenia impressora ni plànols.",
    "Vaig canviar al format CanSat, que té la mida d'una llauna de refresc: 66 per 115 mil·límetres.",
    "El vaig dissenyar des de zero a OnShape, en només dues peces."] },
  9: { gest: "Passa la llauna perquè la toquin.", t: [
    "Imprimir-lo va durar 14 hores i 48 minuts.",
    "Es van gastar 93 grams de plàstic, però 38 eren suports que vaig treure a mà.",
    "El xassís final pesa 55 grams."] },
  10: { gest: "Deixa córrer l'animació: l'MPU no respon.", t: [
    "El cervell és un ESP32, que parla amb els tres sensors per un bus I2C.",
    "Només dos cables de dades per a tots: cada sensor té la seva adreça, com un número de porta.",
    "L'ESP32 els pregunta un per un, cada mig segon.",
    "Un d'ells, l'MPU6050, ja no respon: ara veureu per què."] },
  11: { gest: "Connectar satèl·lit → tapa el sensor de llum → bufa amb la canyeta. Si falla: Reproduir gravació.", t: [
    "Ara el connecto. Cada mig segon envia una línia de dades.",
    "Tapo el sensor de llum: mireu com cau a zero.",
    "Bufo amb una canyeta: la pressió puja.",
    "Això és el que fa un satèl·lit de veritat: mesurar i enviar, però aquí per cable."] },
  12: { gest: "Assenyala la línia vermella dels 1.100 hPa.", t: [
    "A casa vaig provar el sensor ambiental a la terrassa, al menjador i al lavabo amb la dutxa.",
    "El de llum distingeix 750, 45 i 5 lux.",
    "Sóc honest amb una dada: els 1.130 hPa bufant superen el límit del sensor, i cal repetir la prova.",
    "I l'MPU6050 es va cremar en soldar-lo."] },
  13: { gest: "Mou l'slider fins al GEO i torna amb «Missió del TR».", t: [
    "Ara imaginem que el posem en òrbita.",
    "Vaig triar 15 voltes al dia, perquè la traça es repeteixi cada dia: això dona 572 km d'altitud.",
    "A aquesta altura aniria a 7,57 km per segon.",
    "Si el pujo fins al GEO, va molt més lent."] },
  14: { gest: "Assenyala el triangle.", t: [
    "Des de Catalunya, només el veuríem quan és per sobre de l'horitzó.",
    "Amb trigonometria, una passada dura com a màxim 12 minuts i mig, i 8 si comptem a partir de 10 graus.",
    "De mitjana, uns 5 a 8 minuts, en 4 a 6 passades al dia."] },
  15: { gest: "Deixa que caiguin els blocs.", t: [
    "Per pujar-lo cal un canvi de velocitat d'uns 9,8 km per segon.",
    "Segons Tsiolkovski, de cada 24 kg a la rampa, només un arriba a l'òrbita.",
    "Per als meus 103 grams, com a mínim 2,37 kg de combustible.",
    "I és una cota baixa: no compta els tancs ni les etapes."] },
  16: { gest: "Clic: apareix el tram de l'MPU nou.", t: [
    "Tot el prototip ha costat 48,46 euros: 1,54 per sota del límit.",
    "Però si substitueixo l'MPU cremat, me'n vaig a 57,45 euros.",
    "Amb 50 euros justos, o un sensor o l'altre."] },
  17: { gest: "Quatre clics, un per peça que falta.", t: [
    "Per anar a l'espai de veritat, li falten quatre coses.",
    "Energia: panells i bateries. Ràdio: antena per parlar a més de 2.700 km.",
    "Blindatge contra la radiació.",
    "I un material que no s'estovi a 45 graus, com fa el PLA."] },
  18: { gest: "Llegeix la frase i recorda la votació. No diguis «gràcies» sense obrir preguntes.", t: [
    "La resposta és no: amb 50 euros no es pot anar a l'espai.",
    "La hipòtesi es confirma: prototip sí, espai no.",
    "Però sí que es pot construir un satèl·lit que pensa, mesura i transmet com un de veritat, i calcular què li faltaria.",
    "Al principi, alguns de vosaltres pensàveu que sí. Ara ja sabeu per què no."] },
};
