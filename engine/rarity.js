// Brobloxia Birth Lottery: optional, visual-only metadata.
// Values are supplied by the creator; this does not calculate demographic statistics.
export const TIERS={common:'#bfc9d1',uncommon:'#78dea2',rare:'#72b8ff',epic:'#c5a0ff',legendary:'#ffce68',mythic:'#ff8181',divine:'#ffacd9'}
const LABELS={en:'BIRTH LOTTERY',es:'LOTERÍA DE NACIMIENTO'}
export function applyRarity(shots,meta){
  for(const shot of shots)delete shot.rarity
  const tier=String(meta?.rarity||'').trim().toLowerCase(),country=String(meta?.country||'').trim().slice(0,60)
  if(!Object.hasOwn(TIERS,tier)||!country||!shots.length)return
  const n=Number(meta.rarity_scene||2),i=Math.max(0,Math.min(shots.length-1,Number.isFinite(n)?Math.round(n)-1:1))
  shots[i].rarity={tier,country,odds:String(meta.odds||'').trim().slice(0,48),label:LABELS[meta.language]||LABELS.en}
}
export function drawRarity(g,w,h,shot,t){
  const r=shot.rarity;if(!r||w>=h)return
  const span=shot.t1-shot.t0,elapsed=Math.max(0,t-shot.t0),u=Math.min(1,elapsed/Math.min(.24,span*.25)),scale=.9+.1*(1-(1-u)**3),alpha=Math.min(1,elapsed/.12+.04),color=TIERS[r.tier]
  // Keep the card above dialogue, well inside Shorts' left and right UI margins.
  const k=w/1080;g.save();g.translate(w*.45,h*.17);g.scale(k*scale,k*scale);g.globalAlpha=alpha
  const H=r.odds?282:224,x=-405,y=-H/2,W=810;g.shadowColor='#0009';g.shadowBlur=24;g.fillStyle='#231e24ee';g.beginPath();g.roundRect(x,y,W,H,32);g.fill();g.shadowBlur=0;g.strokeStyle=color;g.lineWidth=5;g.stroke()
  const txt=(word,base,size,fill,max=735)=>{g.font='800 '+size+'px Poppins, sans-serif';const m=g.measureText(word).width;if(m>max)g.font='800 '+(size*max/m)+'px Poppins, sans-serif';g.fillStyle=fill;g.fillText(word,0,base)}
  g.textAlign='center';g.textBaseline='middle';txt(r.label,y+38,32,'#eee5d6');txt(r.country,y+99,61,'#fff9ed');txt(r.tier.toUpperCase(),y+172,70,color)
  if(r.odds)txt(r.odds,y+240,44,'#fff9ed')
  g.restore()
}
