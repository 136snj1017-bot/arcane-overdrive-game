const fs=require('fs'),path=require('path');
const data=path.join(__dirname,'../data');
const read=n=>JSON.parse(fs.readFileSync(path.join(data,n),'utf8'));
const cards=read('cards.json'),classes=read('classes.json'),events=read('events.json'),ranks=read('ranks.json');
function assert(ok,msg){if(!ok)throw new Error(msg);}
for(const [name,items] of [['cards',cards],['classes',classes],['events',events],['ranks',ranks]]){
  assert(Array.isArray(items),`${name} must be an array`);
  assert(new Set(items.map(x=>x.id)).size===items.length,`${name} contains duplicate IDs`);
  assert(items.every(x=>x.id&&x.name&&(x.description!==undefined||x.effect!==undefined||x.duty!==undefined)),`${name} contains incomplete entries`);
}
assert(classes.length===13,'Expected 13 classes');
assert(ranks.length===5,'Expected 5 social ranks');
assert(cards.length>=100,'Expected 100+ cards');
assert(events.length>=20,'Expected 20+ world events');
assert(cards.every(c=>c.effect&&c.target),'Every card needs effect and target data');
console.log(`Validated ${cards.length} cards, ${classes.length} classes, ${ranks.length} ranks and ${events.length} events.`);
