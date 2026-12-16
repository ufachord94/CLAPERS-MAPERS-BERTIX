"""Genera data/dades.json: cada xifra de la presentació amb pàgina del TR i estat."""
import json
V,R,P="verificat","recalculat","PENDENT"
d=[]
def a(id,valor,unitat,context,pag,estat,nota=None):
    e=dict(id=id,valor=valor,unitat=unitat,context=context,pagina_TR=pag,estat=estat)
    if nota: e["nota"]=nota
    d.append(e)
# Projecte
a("pressupost_limit",50,"€","Límit de la pregunta de recerca",5,V)
a("cost_total",48.46,"€","Cost total del prototip (suma annex A)",45,P,"Abstract diu 47,62 € (p. 2). Suma recalculada = 48,46 €. Incoherència #1")
a("marge_pressupost",1.54,"€","50 − 48,46",45,P,"Depèn de #1")
a("cost_esp32",13.49,"€","Keyestudio ESP32-WROOM-32",45,V)
a("cost_bme280",9.49,"€","GY-BME280",45,V)
a("cost_mpu6050",8.99,"€","MPU6050 GY-521 (cremat)",45,V)
a("cost_bh1750",8.99,"€","BH1750FVI GY-302",45,V)
a("cost_pla",2.05,"€","93,29 g × 22 €/kg = 2,052 €",45,R)
a("cost_cablatge",5.45,"€","Dupont, pins, estany, decapant",45,V)
a("cost_amb_mpu_nou",57.45,"€","48,46 + 8,99 si es substitueix l'MPU6050",45,P,"Calculat per mi, no surt al TR. Incoherència #13")
# Estructura
a("canSat_diametre",66,"mm","Diàmetre exterior",22,V)
a("canSat_alcada",115,"mm","Alçada",22,V)
a("cubesat_costat",10,"cm","CubeSat 1U 10×10×10 cm",18,V)
a("cubesat_peces",6,"peces","El CubeSat s'imprimia en 6 peces",22,V)
a("cansat_peces",2,"peces","Xassís CanSat en 2 peces",22,V)
a("temps_impressio","14 h 48 min","","Temps total d'impressió",24,V)
a("filament_total",93.29,"g","Filament consumit (29,61 m)",24,V)
a("massa_suports",38.09,"g","Suports en arbre retirats",24,V)
a("massa_xassis",55.20,"g","Xassís net (93,29 − 38,09 = 55,20)",24,R)
a("massa_electronica",24.80,"g","Electrònica i cablatge",49,V)
a("massa_prototip",80,"g","55,20 + 24,80",49,R)
a("massa_pila_AA",23,"g","Pila alcalina AA (supòsit de vol)",40,P,"Incoherència #6: el prototip s'alimenta per USB")
a("massa_vol",103,"g","80 g + pila AA",40,P,"Incoherència #6")
a("pla_estovament",45,"°C","El PLA s'estova a partir de 45 °C",23,V)
a("broquet_temp","220 / 200","°C","1a capa / resta",24,V)
a("base_temp",55,"°C","Temperatura de la safata",24,V)
# Electrònica
a("i2c_sda","GPIO 21","","Pin SDA",28,V)
a("i2c_scl","GPIO 22","","Pin SCL",28,V)
a("addr_bme280","0x76","","Adreça I2C BME280",46,V)
a("addr_mpu6050","0x68","","Adreça I2C MPU6050",47,V)
a("addr_bh1750","0x23","","Adreça I2C BH1750",47,V)
a("baud",115200,"baud","Port sèrie USB",31,V)
a("periode_mostra",500,"ms","Una trama CSV cada 500 ms",31,V)
a("freq_mostra",2,"Hz","2 mostres/s",31,V)
a("variables",12,"","Columnes del CSV (inclòs el temps)",31,V)
# Resultats
a("temp_terrassa",8,"°C","Situació 1 terrassa",32,V)
a("hum_terrassa",89,"%","Situació 1 terrassa",32,V)
a("temp_menjador",22,"°C","Situació 2 menjador",32,V)
a("hum_menjador",85,"%","Situació 2 menjador",32,P,"85 % en un menjador a 22 °C és molt alt; risc de pregunta (#16)")
a("temp_lavabo",32,"°C","Situació 3 lavabo amb dutxa",32,V)
a("hum_lavabo",96,"%","Situació 3 lavabo amb dutxa",32,V)
a("pressio_repos",1020,"hPa","Situació 1, interior",33,V)
a("pressio_bufant",1130,"hPa","Bufant amb canyeta",33,V,"Decisió de l'autor (16/12/2026): es presenta tal com surt al TR")
a("lux_max",750,"lux","Llanterna al màxim",33,V)
a("lux_min",45,"lux","Llanterna al mínim",33,P,"El mètode diu 'màxima potència' dues vegades. Incoherència #9")
a("lux_fosc",5,"lux","Llums apagats",33,V)
# Física: exemple 500 km
a("ex500_v",7614,"m/s","Exemple teòric h = 500 km (TR: 7.615)",12,R,"Recalculat 7.614,0 m/s; diferència d'arrodoniment")
a("ex500_T",5670,"s","Exemple 500 km (TR: 5.669 s ≈ 94,5 min)",12,R)
a("ex500_voltes",15.24,"voltes/dia","Exemple 500 km",12,R)
# Missió
a("voltes_dia",15,"voltes/dia","Requisit de disseny",34,V)
a("periode",5760,"s","86.400 / 15 = 96 min",34,R)
a("periode_min",96,"min","5.760 s",34,R)
a("radi_orbital",6943476.25,"m","r = ∛(T²GM/4π²)",34,R)
a("altitud",572.4,"km","h = r − R (recalculat 572,48 km; el TR trunca)",34,R,"572,476 km arrodonit seria 572,5. Usem 572,4 per coherència amb el TR")
a("v_orbital",7574.16,"m/s","v = √(GM/r)",35,R)
a("v_orbital_kms",7.57,"km/s","",35,R)
a("v_orbital_kmh",27267,"km/h","Calculat per mi (no surt al TR)",35,R)
a("desplacament",24,"°/volta","360° / 15 (desplaçament longitudinal)",35,P,"El TR l'anomena 'inclinació'. Incoherència #7")
a("omega",1.091e-3,"rad/s","2π/T",37,R)
a("alpha_horitzo",23.43,"°","arccos(R/r)",36,R)
a("finestra_0",750,"s","Horitzó a horitzó (12 min 30 s)",37,R,"Recalculat 749,7 s")
a("finestra_10",492,"s","Per sobre de 10° (8 min 12 s)",37,R,"Recalculat 491,6 s")
a("passades_dia","4–6","passades","Des de Catalunya",37,P,"Estimació no calculada al TR. Incoherència #3/#12")
a("finestra_mitjana","5–8","min","Mitjana per passada",37,P,"Les conclusions diuen 8–12 min. Incoherència #3")
a("temps_diari","25–35","min/dia","Total diari",37,P,"Estimació no calculada")
a("distancia_horitzo",2761,"km","√(r²−R²); conclusions diuen 'més de 2.700 km'",41,R)
# Llançament
a("dv_ideal",8226.6,"m/s","√(v² + 2GM(1/R − 1/r))",38,R)
a("dv_perdues",1600,"m/s","Pèrdues per gravetat i fregament (supòsit)",38,P,"Supòsit sense font. Incoherència #12")
a("dv_total",9826.6,"m/s","",38,R)
a("isp",315,"s","Impuls específic suposat",39,V)
a("g0",9.81,"m/s²","",39,V)
a("ratio_masses",24.05,"","m₀/m_f = e^(Δv/Isp·g₀)",39,R)
a("frac_propellent",95.8,"%","23,05 / 24,05",39,R)
a("propellent_per_kg",23.05,"kg/kg","",39,R)
a("combustible_prototip",2.37,"kg","0,103 × 23,05 (ordre de magnitud, una sola etapa)",40,P,"Incoherència #12: m_f inclou l'estructura del coet")
# Referències del simulador
a("ref_iss",400,"km","Altitud aproximada ISS (marca del simulador)",None,P,"No surt al TR amb xifra. Confirmar si es manté")
a("ref_gps",20200,"km","GPS (MEO). TR diu 'habitualment uns 20.000 km'",16,P,"Usar 20.000 km (xifra del TR) o 20.200?")
a("ref_geo",35786,"km","GEO",17,V)
a("geo_periode_calc",23.94,"h","Recalculat amb R=6.371 km (dia sideri 23 h 56 min); TR diu 'exactament 24 h'",17,R)
# Constants
a("G",6.67e-11,"N·m²/kg²","Sempre positiva a la presentació (el TR posa −)",8,P,"Incoherència #8")
a("M_terra",5.972e24,"kg","",8,V)
a("R_terra",6371,"km","",8,V)
# Història
a("cubesat_any",1999,"","Cal Poly (Puig-Suari) + Stanford (Twiggs)",50,V)
a("cubesat_massa_max",1.33,"kg","Massa màxima 1U (fins a 2,0 kg segons llançador)",50,V)
# Afegides al pas 4
import math as _m
_GM=6.67e-11*5.972e24; _R=6.371e6
a("v_leo_aprox",7.8,"km/s","Velocitat orbital aproximada en LEO",7,V)
a("leo_min",160,"km","Límit inferior LEO (text)",16,V)
a("leo_max",2000,"km","Límit superior LEO / inferior MEO",16,V)
a("geo_r",42164,"km","Radi GEO des del centre de la Terra",15,V)
_Tg=2*_m.pi*_m.sqrt((_R+35786e3)**3/_GM)
a("geo_T_text",f"{int(_Tg//3600)} h {int(_Tg%3600//60)} min","","Període GEO recalculat (dia sideri)",17,R)
a("kepler_K",4*_m.pi**2/_GM,"s²/m³","K = 4π²/GM",15,R)
a("distancia_TR",2700,"km","'antenes capaces de comunicar-se a més de 2.700 km'",41,V)
a("vots_hipotesi_prototip","confirmada","","Es pot fer un prototip funcional a terra",41,V)
a("cubesat_any_text","1999","","Any de creació de l'estàndard (text, sense separador de milers)",50,V)
a("frac_carrega",100/24.05,"%","1 / 24,05 de la massa inicial arriba a l'òrbita",39,R)
a("massa_combustible_g",2370,"g","2,37 kg en grams per a la comparació a escala",40,R)
a("cos_alpha",6.371e6/6943476.25,"","cos α = R/r",36,R)
a("exponent_tsiolkovski",9826.64/(315*9.81),"","Δv/(Isp·g0)",39,R)
a("massa_vol_kg",0.103,"kg","",40,V)
a("cost_abstract",47.62,"€","Xifra errònia de l'abstract",2,V,"Incoherència #1: només es cita per explicar l'error")
a("bme_min",300,"hPa","Abast mínim del BME280",None,"extern","Full de dades de Bosch")
a("bme_max",1100,"hPa","Abast màxim del BME280",None,"extern","Full de dades de Bosch")
a("iss_massa",420000,"kg","Massa aproximada de l'ISS (NASA)",None,"extern","NASA, ISS Facts and Figures: ~420.000 kg")
a("rot_terra",round(465.1*_m.cos(_m.radians(41.4))),"m/s","Velocitat de rotació de la Terra a 41,4° N (465,1·cos φ)",None,"extern","Càlcul propi, no surt al TR")
a("pla_densitat",1.31,"g/cm³","",23,V)
a("filament_m",29.61,"m","",24,V)
a("pla_flux",0.98,"","Ràtio de flux",24,V)
a("pla_vol",15,"mm³/s","Velocitat volumètrica màxima",24,V)
a("pla_preu",22,"€/kg","",45,V)
a("pla_diametre",1.75,"mm","",23,V)
a("ex500_r",6871,"km","",12,V)
a("ex500_h",500,"km","Altitud de l'exemple teòric",12,V)
a("finestra_0_min",12.5,"min","750 s",37,R)
a("gemini_f13","14-10-2026","","Data de la fig. 13",14,V)
a("gemini_f22","12-11-2026","","Data de la fig. 22",28,V)
a("gemini_f24","16-11-2026","","Data de la fig. 24",30,V)
a("dia_s",86400,"s","Durada d'un dia",34,V)
a("blocs_combustible",23,"","Blocs de combustible (part entera de 23,05)",39,R)
a("blocs_total",24,"","Blocs totals (part entera de 24,05)",39,R)
# Decisions del 15/12/2026: propostes d'incoherencies.md acceptades
RES={"cost_total":(V,"Resolt #1: 48,46 € a tot arreu"),"marge_pressupost":(R,"Resolt #1"),
 "cost_amb_mpu_nou":(R,"Resolt #14: s'assumeix i es diu a la presentació"),
 "massa_pila_AA":(V,"Resolt #6: presentat com a supòsit de vol (i insuficient)"),"massa_vol":(V,"Resolt #6: supòsit de vol"),
 "lux_min":(V,"Resolt #9: màxim / mínim / llums apagats"),
 "desplacament":(R,"Resolt #7: 'desplaçament longitudinal'"),
 "passades_dia":("estimacio_TR","Resolt #3: estimació del TR, no calculada"),"finestra_mitjana":("estimacio_TR","Resolt #3: 'fins a 8–12 min; uns 5–8 de mitjana'"),
 "temps_diari":("estimacio_TR","Estimació del TR"),
 "dv_perdues":("suposit","Resolt #12: supòsit habitual, sense font pròpia"),
 "combustible_prototip":(R,"Resolt #12: ordre de magnitud i cota inferior"),
 "ref_iss":("extern","Dada externa, no surt al TR; marcada a pantalla"),
 "ref_gps":(V,"Resolt: s'usa la xifra del TR, 20.000 km"),
 "G":(V,"Resolt #8: sempre positiva")}
for e in d:
    if e["id"] in RES: e["estat"],e["nota"]=RES[e["id"]]
    if e["id"]=="ref_gps": e["valor"]=20000; e["context"]="MEO/GPS, 'habitualment uns 20.000 km'"
json.dump(dict(font="TR Pau Clapera, 'És possible dissenyar un satèl·lit amb menys de 50 €?' (51 pàg.)",
  nota="pagina_TR = número de pàgina impresa = pàgina del PDF. estat: verificat | recalculat | estimacio_TR | suposit | extern | PENDENT. Recalculs: tools/recalcul.py",
  dades=d),open("data/dades.json","w"),ensure_ascii=False,indent=1)
print(len(d),"entrades;",sum(x['estat']==P for x in d),"PENDENT")
# Còpia JS perquè la presentació funcioni també oberta amb doble clic (file://)
doc=json.load(open("data/dades.json"))
open("data/dades.js","w").write("/* Generat per tools/genera_dades.py · no editar */\nwindow.DADES="+json.dumps(doc,ensure_ascii=False)+";\n")
