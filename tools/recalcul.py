"""Recalcul independent de totes les xifres físiques del TR (Fase 0)."""
import math, json
G=6.67e-11; M=5.972e24; R=6.371e6; GM=G*M; g0=9.81; Isp=315
out={}
def orbit(r):
    v=math.sqrt(GM/r); T=2*math.pi*math.sqrt(r**3/GM); return v,T,86400/T
# exemple teòric 500 km (2.2.3)
v,T,n=orbit(R+500e3); out['ex500']=dict(v=v,T=T,Tmin=T/60,voltes=n)
# missió: 15 voltes/dia
T=86400/15; r=(T**2*GM/(4*math.pi**2))**(1/3); h=r-R; v=math.sqrt(GM/r)
out['missio']=dict(T=T,r=r,h_km=h/1e3,v=v,v_kmh=v*3.6,desplac_deg=360/15)
# finestra
w=2*math.pi/T
def lam(eps_deg):
    e=math.radians(eps_deg); return math.acos(R*math.cos(e)/r)-e
for e in (0,10):
    l=lam(e); out[f'finestra_{e}']=dict(lambda_rad=l,lambda_deg=math.degrees(l),t=2*l/w)
out['omega']=w; out['cos_alpha']=R/r
# GEO i referències
for name,hk in (('ISS',400),('GPS',20200),('GEO',35786)):
    v_,T_,n_=orbit(R+hk*1e3); out[name]=dict(v=v_,T_h=T_/3600)
# Δv i Tsiolkovski
dv_id=math.sqrt(v**2+2*GM*(1/R-1/r)); dv=dv_id+1600
ratio=math.exp(dv/(Isp*g0)); prop_per_kg=ratio-1
out['dv']=dict(ideal=dv_id,total=dv,exponent=dv/(Isp*g0),m0_mf=ratio,prop_per_kg=prop_per_kg,frac_prop=prop_per_kg/ratio,
              m_comb_103g=0.103*prop_per_kg)
# pressupost
items={'ESP32':13.49,'BME280':9.49,'MPU6050':8.99,'BH1750':8.99,'PLA':0.09329*22.0,'Cablatge':5.45}
out['pressupost']=dict(items=items,total=sum(items.values()),PLA_exacte=0.09329*22)
# masses
out['masses']=dict(xassis_mes_suports=55.20+38.09,electronica_mes_xassis=55.20+24.80)
print(json.dumps(out,indent=1,ensure_ascii=False))
