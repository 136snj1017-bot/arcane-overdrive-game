const fs=require('fs'),path=require('path');
const data=path.join(__dirname,'../data');
const read=n=>JSON.parse(fs.readFileSync(path.join(data,n),'utf8'));
const cards=read('cards.json'),classes=read('classes.json'),events=read('events.json');
function assert(ok,msg){if(!ok)throw new Error(msg);}
for(const [name,items] of [['cards',cards],['classes',classes],['events',events]]){
  assert(Array.isArray(items),`${name} must be an array`);
  assert(new Set(items.map(x=>x.id)).size===items.length,`${name} contains duplicate IDs`);
  assert(items.every(x=>x.id&&x.name&&(x.description!==undefined||x.effect!==undefined||x.duty!==undefined)),`${name} contains incomplete entries`);
}
assert(classes.length===13,'Expected 13 classes');
assert(!fs.existsSync(path.join(data,'ranks.json')),'Ranks data should be removed');
assert(cards.length>=130,'Expected expanded card pool');
assert(events.length<=12,'World events should stay concise');
assert(!events.some(e=>['ev17','ev18','ev19'].includes(e.id)),'Rank-specific events must be removed');
assert(cards.some(c=>c.type==='방어'&&c.effect.shield>0),'Expected numeric defense cards');
assert(cards.every(c=>c.effect&&c.target),'Every card needs effect and target data');
assert(!cards.some(c=>['무기','방패','투구','갑옷','장신구'].includes(c.type)),'Equipment must be integrated into combat cards');
assert(!cards.some(c=>c.effect.slot),'Standalone equipment slots must not be used');
assert(events.every(e=>['fantasy','steampunk','cyberpunk'].includes(e.theme)),'Every world event needs a supported visual theme');
assert(cards.filter(c=>c.type==='공격').length>=35,'Need a larger attack card pool');
assert(cards.filter(c=>c.type==='방어').length>=25,'Need a larger defense card pool');
console.log(`Validated ${cards.length} cards, ${classes.length} job protocols and ${events.length} world events.`);
