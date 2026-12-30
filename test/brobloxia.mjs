import assert from 'node:assert/strict'
import {readStory,direct} from '../engine/director.js'
import {findItems,readItems,ITEM_NAMES} from '../engine/items.js'
import {readCharacter} from '../engine/custom.js'
import {applyRarity,drawRarity,TIERS} from '../engine/rarity.js'
const source=`title: Birth Lottery
country: South Korea
rarity: epic
odds: 0.186% · 1 in 538
rarity_scene: 2
language: en
music: none
character: jin skin=light hair=black style=curtain eyes=brown wear=hoodie top=sage legs=slate voice=boy extra=cartoon
---
[place=street time=day who=jin do=stand mood=shock cam=close] What if your birthplace was chosen at random?
[place=street time=dusk who=jin do=cheer mood=happy cam=wide item=dumpling@jin] You unlocked South Korea. Epic rarity!
[place=school time=day who=jin do=walk mood=happy cam=wide] Every day could be a new adventure.`
const {meta,lines,chars,notes}=readStory(source),shots=direct(lines,chars)
assert.deepEqual(notes,[])
assert.equal(chars[0].look.style,'curtain')
assert.equal(chars[0].look.cartoon,1)
assert.equal(readCharacter('mina hair=black style=sleek top=cream').look.style,'sleek')
assert.ok(ITEM_NAMES.includes('dumpling'))
assert.equal(readItems('dumpling@jin',['jin'])[0].w,'jin')
assert.equal(findItems('I found the legendary dumpling squishy.').items[0].k,'dumpling')
assert.equal(shots[1].items[0].k,'dumpling')
assert.ok(!shots.some(s=>s.text.includes('0.186')))
applyRarity(shots,meta)
assert.equal(shots[1].rarity.tier,'epic')
assert.equal(shots[1].rarity.odds,'0.186% · 1 in 538')
assert.equal(shots[0].rarity,undefined)
assert.equal(Object.keys(TIERS).length,7)
applyRarity(shots,{...meta,language:'es',rarity_scene:1})
assert.equal(shots[0].rarity.label,'LOTERÍA DE NACIMIENTO')
assert.equal(shots[1].rarity,undefined)
// Exercise actual draw logic with a lightweight recording canvas context.
const written=[],ctx=new Proxy({measureText:x=>({width:x.length*50}),fillText:x=>written.push(x)},{get:(o,k)=>o[k]??(()=>{})})
drawRarity(ctx,1080,1920,{...shots[0],t0:0,t1:3},1)
assert.ok(written.includes('South Korea'))
assert.ok(written.includes('EPIC'))
assert.ok(written.includes('0.186% · 1 in 538'))
applyRarity(shots,{rarity:'unknown',country:'Test'})
assert.ok(shots.every(s=>!s.rarity))
applyRarity(shots,{rarity:'epic',country:'South Korea',rarity_scene:999})
assert.ok(shots.at(-1).rarity)
console.log('Brobloxia tests passed')
