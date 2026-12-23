export const PI=Math.PI;
export const mmFactor={mm:1,cm:10,m:1000,in:25.4,ft:304.8};
export function valid(n,name='Value',allowZero=false){n=Number(n);if(!Number.isFinite(n)||n<0||(!allowZero&&n===0)||n>1e12)throw new Error(`${name} must be a valid ${allowZero?'non-negative':'positive'} number`);return n}
const p=(v,k)=>valid(v[k],k);
const nonneg=(v,k)=>valid(v[k]??0,k,true);
export const SHAPES=[
 ['cylinder','Round bar / cylinder',[['d','Diameter'],['l','Length']]],
 ['block','Rectangular block',[['a','Width'],['b','Height'],['l','Length']]],
 ['square','Square bar',[['a','Side'],['l','Length']]],
 ['pipe','Round pipe / bush',[['d','Outer diameter'],['id','Inner diameter'],['l','Length']]],
 ['squareTube','Square hollow tube',[['a','Outer side'],['t','Wall thickness'],['l','Length']]],
 ['rectTube','Rectangular hollow tube',[['a','Outer width'],['b','Outer height'],['t','Wall thickness'],['l','Length']]],
 ['hex','Hex bar (across flats)',[['a','Across flats'],['l','Length']]],
 ['oct','Octagon bar (across flats)',[['a','Across flats'],['l','Length']]],
 ['polygon','Regular polygon bar',[['n','Number of sides'],['s','Side length'],['l','Length']]],
 ['ellipse','Elliptical cylinder',[['a','Major diameter'],['b','Minor diameter'],['l','Length']]],
 ['halfround','Half-round bar',[['d','Diameter'],['l','Length']]],
 ['quarterround','Quarter-round bar',[['d','Diameter'],['l','Length']]],
 ['triangle','Triangular prism',[['a','Base'],['b','Perpendicular height'],['l','Length']]],
 ['trapezoid','Trapezoidal prism',[['a','Parallel side A'],['b','Parallel side B'],['h','Perpendicular height'],['l','Length']]],
 ['disc','Circular plate / disc',[['d','Diameter'],['l','Thickness']]],
 ['ring','Washer / ring',[['d','Outer diameter'],['id','Inner diameter'],['l','Thickness']]],
 ['plate','Rectangular plate',[['a','Width'],['b','Length'],['l','Thickness']]],
 ['cone','Cone',[['d','Base diameter'],['l','Height']]],
 ['frustum','Truncated cone',[['d','Large diameter'],['id','Small diameter'],['l','Height']]],
 ['sphere','Sphere',[['d','Diameter']]],
 ['hemisphere','Hemisphere',[['d','Diameter']]],
 ['hollowSphere','Hollow sphere',[['d','Outer diameter'],['id','Inner diameter']]],
 ['ellipsoid','Ellipsoid',[['a','Axis X diameter'],['b','Axis Y diameter'],['d','Axis Z diameter']]],
 ['torus','Torus',[['d','Major centreline diameter'],['a','Tube diameter']]],
 ['pyramid','Rectangular pyramid',[['a','Base width'],['b','Base length'],['l','Height']]],
 ['wedge','Wedge (triangular prism)',[['a','Base width'],['b','Height'],['l','Length']]],
 ['sphericalCap','Spherical cap',[['d','Sphere diameter'],['h','Cap height']]],
 ['flange','Circular flange with bolt holes',[['d','Outer diameter'],['id','Centre bore'],['l','Thickness'],['hd','Bolt-hole diameter'],['n','Number of bolt holes']]],
 ['angle','L-angle (sharp corner)',[['a','Leg A'],['b','Leg B'],['t','Thickness'],['l','Length']]],
 ['channel','C-channel (sharp corner)',[['a','Overall width'],['b','Overall height'],['t','Thickness'],['l','Length']]],
 ['ibeam','I/H-beam (sharp corner)',[['a','Flange width'],['b','Overall height'],['t','Web thickness'],['f','Flange thickness'],['l','Length']]],
 ['tbeam','T-section (sharp corner)',[['a','Flange width'],['b','Overall height'],['t','Web thickness'],['f','Flange thickness'],['l','Length']]],
 ['step','Stepped round shaft (two sections)',[['d','Diameter 1'],['l','Length 1'],['d2','Diameter 2'],['l2','Length 2']]],
 ['direct','Direct solid volume',[['v','Volume (mm³ at mm units)']]],
 ['section','Cross-section × length',[['a','Cross-sectional area (mm² at mm units)'],['l','Length']]],
 ['polygon2d','Irregular polygon extrusion',[['l','Extrusion length']]]
].map(([id,name,fields])=>({id,name,fields}));
const circle=d=>PI*d*d/4;
const needOuter=(outer,inner)=>{if(inner>=outer)throw new Error('Inner diameter must be smaller than outer diameter')};
export function polygonArea(points){if(!Array.isArray(points)||points.length<3)throw new Error('Enter at least three polygon vertices');let a=0;for(let i=0;i<points.length;i++){const u=points[i],w=points[(i+1)%points.length];if(![...u,...w].every(Number.isFinite))throw new Error('Invalid polygon coordinates');a+=u[0]*w[1]-w[0]*u[1]}if(Math.abs(a)<1e-9)throw new Error('Polygon has zero area');return Math.abs(a)/2}
export function parsePoints(s){let out=s.trim().split(/\s*;\s*|\n+/).map(row=>row.trim().split(/[\s,]+/).map(Number));if(out.some(x=>x.length!==2||x.some(y=>!Number.isFinite(y))))throw new Error('Use coordinate pairs: 0,0;100,0;100,50;0,50');return out}
export function volume(id,v,points){let d,a,b,l,id2,t,n,h,f,s;
switch(id){
case 'cylinder':case 'disc': d=p(v,'d');l=p(v,'l');return circle(d)*l;
case 'block':case 'plate':return p(v,'a')*p(v,'b')*p(v,'l');
case 'square':return p(v,'a')**2*p(v,'l');
case 'pipe':case 'ring':d=p(v,'d');id2=p(v,'id');needOuter(d,id2);return (circle(d)-circle(id2))*p(v,'l');
case 'squareTube':a=p(v,'a');t=p(v,'t');if(2*t>=a)throw Error('Wall thickness is too large');return (a*a-(a-2*t)**2)*p(v,'l');
case 'rectTube':a=p(v,'a');b=p(v,'b');t=p(v,'t');if(2*t>=Math.min(a,b))throw Error('Wall thickness is too large');return (a*b-(a-2*t)*(b-2*t))*p(v,'l');
case 'hex':return Math.sqrt(3)/2*p(v,'a')**2*p(v,'l');
case 'oct':return 8*Math.tan(PI/8)*(p(v,'a')/2)**2*p(v,'l');
case 'polygon':n=p(v,'n');if(!Number.isInteger(n)||n<3||n>100)throw Error('Sides must be 3–100');return n*p(v,'s')**2/(4*Math.tan(PI/n))*p(v,'l');
case 'ellipse':return PI*p(v,'a')*p(v,'b')/4*p(v,'l');
case 'halfround':return circle(p(v,'d'))*p(v,'l')/2;
case 'quarterround':return circle(p(v,'d'))*p(v,'l')/4;
case 'triangle':case 'wedge':return p(v,'a')*p(v,'b')*p(v,'l')/2;
case 'trapezoid':return (p(v,'a')+p(v,'b'))*p(v,'h')*p(v,'l')/2;
case 'cone':return circle(p(v,'d'))*p(v,'l')/3;
case 'frustum':d=p(v,'d');id2=p(v,'id');if(id2>d)throw Error('Small diameter exceeds large diameter');return PI*p(v,'l')*(d*d+d*id2+id2*id2)/12;
case 'sphere':return PI*p(v,'d')**3/6;
case 'hemisphere':return PI*p(v,'d')**3/12;
case 'hollowSphere':d=p(v,'d');id2=p(v,'id');needOuter(d,id2);return PI*(d**3-id2**3)/6;
case 'ellipsoid':return PI*p(v,'a')*p(v,'b')*p(v,'d')/6;
case 'torus':d=p(v,'d');a=p(v,'a');if(a>=d)throw Error('Tube diameter must be smaller than major diameter');return PI*PI*d*a*a/4;
case 'pyramid':return p(v,'a')*p(v,'b')*p(v,'l')/3;
case 'sphericalCap':d=p(v,'d');h=p(v,'h');if(h>d)throw Error('Cap height must not exceed sphere diameter');return PI*h*h*(d/2-h/3);
case 'flange':d=p(v,'d');id2=nonneg(v,'id');needOuter(d,id2);n=nonneg(v,'n');if(!Number.isInteger(n)||n>10000)throw Error('Hole count must be a whole number');h=nonneg(v,'hd');if(h>=d)throw Error('Bolt hole diameter invalid');a=circle(d)-circle(id2)-n*circle(h);if(a<=0)throw Error('Holes exceed flange volume; check overlap');return a*p(v,'l');
case 'angle':a=p(v,'a');b=p(v,'b');t=p(v,'t');if(t>=Math.min(a,b))throw Error('Thickness too large');return (t*(a+b-t))*p(v,'l');
case 'channel':a=p(v,'a');b=p(v,'b');t=p(v,'t');if(2*t>=b||t>=a)throw Error('Thickness too large');return (a*b-(a-t)*(b-2*t))*p(v,'l');
case 'ibeam':a=p(v,'a');b=p(v,'b');t=p(v,'t');f=p(v,'f');if(2*f>=b||t>=a)throw Error('Section thickness too large');return (2*a*f+(b-2*f)*t)*p(v,'l');
case 'tbeam':a=p(v,'a');b=p(v,'b');t=p(v,'t');f=p(v,'f');if(f>=b||t>=a)throw Error('Section thickness too large');return (a*f+(b-f)*t)*p(v,'l');
case 'step':return circle(p(v,'d'))*p(v,'l')+circle(p(v,'d2'))*p(v,'l2');
case 'direct':return p(v,'v');
case 'section':return p(v,'a')*p(v,'l');
case 'polygon2d':return polygonArea(points)*p(v,'l');
default:throw Error('Unknown shape')}
}
export function toMMvalues(values,unit,id){const k=mmFactor[unit];if(!k)throw Error('Invalid dimension unit');const out={};for(const [name,value] of Object.entries(values)){out[name]=Number(value)*(name==='n'?1:name==='v'?k**3:(id==='section'&&name==='a')?k*k:k)}return out}
export function weightKg(mm3,density){return valid(mm3,'Volume')*valid(density,'Density')/1e6}
export function costing({rawKg,finishedKg=rawKg,qty=1,rate=0,scrapRate=0,cut=0,transport=0,handling=0,machining=0,wastage=0,gst=0,discount=0}){let q=valid(qty,'Quantity'),raw=valid(rawKg,'Raw weight'),fin=valid(finishedKg,'Finished weight',true);if(fin>raw)throw Error('Finished weight cannot exceed raw weight');for(let [name,x] of Object.entries({rate,scrapRate,cut,transport,handling,machining,wastage,gst,discount}))valid(x,name,true);if(discount>100||gst>100||wastage>100)throw Error('Percent must be 0–100');const material=raw*q*rate*(1+wastage/100),scrap=(raw-fin)*q*scrapRate,extras=Number(cut)+Number(transport)+Number(handling)+Number(machining)*q,subtotal=Math.max(0,material+extras-scrap),taxable=subtotal*(1-discount/100),tax=taxable*gst/100;return {material,scrap,extras,taxable,tax,total:taxable+tax,perPart:(taxable+tax)/q}}
export function optimizeBar({stock,part,kerf=0,end=0,qty=1}){stock=valid(stock,'Stock length');part=valid(part,'Part length');kerf=valid(kerf,'Kerf',true);end=valid(end,'End loss',true);qty=valid(qty,'Quantity');if(!Number.isInteger(qty)||qty>1e8)throw Error('Quantity must be a whole number');const usable=stock-end,count=Math.floor((usable+kerf)/(part+kerf));if(count<1)throw Error('Part does not fit the stock');const bars=Math.ceil(qty/count),used=qty*part,offcuts=bars*stock-used-qty*kerf-bars*end;return{count,bars,used,remaining:Math.max(0,offcuts),utilization:100*used/(bars*stock)}}
export function optimizePlate({sw,sh,pw,ph,kerf=0,margin=0,qty=1}){sw=valid(sw,'Stock width');sh=valid(sh,'Stock height');pw=valid(pw,'Part width');ph=valid(ph,'Part height');kerf=valid(kerf,'Kerf',true);margin=valid(margin,'Margin',true);qty=valid(qty,'Quantity');if(!Number.isInteger(qty)||qty>1e8)throw Error('Quantity must be a whole number');let w=sw-2*margin,h=sh-2*margin;const calc=(a,b)=>({cols:Math.max(0,Math.floor((w+kerf)/(a+kerf))),rows:Math.max(0,Math.floor((h+kerf)/(b+kerf))),pw:a,ph:b});const x=calc(pw,ph),y=calc(ph,pw);const pick=x.cols*x.rows>=y.cols*y.rows?x:y;const per=pick.cols*pick.rows;if(!per)throw Error('Part does not fit sheet');let sheets=Math.ceil(qty/per);return {...pick,per,sheets,utilization:100*(qty*pw*ph)/(sheets*sw*sh),remainingArea:sheets*sw*sh-qty*pw*ph}}