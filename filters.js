// Shared vetting rules: the build job uses them to accept videos into the library.
var FaunaFilters=(function(D){
const VAR=[' raw footage',' wildlife footage 4K',' natural sounds',' sighting',' wildlife camera',' in nature',' in the wild footage'];
const TVAR=[' trail camera',' trail cam',' camera trap',' trail cam night',' game camera'];
const NOT=' -kids -cartoon -song -nursery -animation -minecraft -toy -facts -explained -history -documentary -narrated -top -why -ranking -story -ai -sora -veo -cgi -rescue -"what if" -generated -recipe -cooking -cook -mukbang -lure -sofa -drone -fpv -toy -unboxing';
const NAR=/\b(facts?|explain(ed|s)?|history|top ?\d+|\d+ (things|reasons|facts|animals|times|most|of the)|why|how (do|does|did|to|they)|what (happens|if)|rank(ing|ed)|tier list|vs\.?|versus|stor(y|ies)|documentary|narrat\w*|myster(y|ies)|myths?|science|evolution|you (didn'?t|never|won'?t)|insane|shocking|terrifying|scariest|deadliest|most dangerous|biggest|strongest|smartest|craziest|podcast|react(ion|s|ing)?|interview|tutorial|lesson|review|truth|secrets?|explore|learn|guide|everything|meet the|ai)\b/i;
const DESC=/in this (video|episode)|we('ll| will)? (explore|explain|dive|take a look|discover|learn|uncover)|today,? we|narrat|voice ?over|hosted by|sources?:|references?:|chapters?:|00:00/i;
const AIT=/\b(a\.?i\.?|artificial intelligence|generated|sora|veo ?\d?|kling|runway|midjourney|pika|luma|hailuo|minimax|cgi|3d|render(ed)?|unreal engine|blender|fictional|not real|for entertainment|fantasy|imaginary|what if|hybrid|fusion|crossover|mutant|monster|real or fake|fake|rescue[sd]?|rescuing|saved?|saves|saving|begs?|begging|asks? (for )?help|helps?|helped|heartwarming|emotional|touching|grateful|thank(s|ed|ing)?|hero(ic)?|miracle|unbelievable|impossible|never seen before|massive|gigantic|colossal|cried|cry|tears|kindness|mother (cat|dog)|huge|giant(?! (panda|squid|otter|anteater|isopod|armadillo|tortoise|pacific|manta|river|salamander|clam|oceanic|eland|forest hog))|😱|😭|🥺|❤️)/iu;
const AID=/\b(a\.?i\.?|artificial intelligence|ai[- ]generated|generated (with|by|using)|made (with|using) (ai|sora|veo)|sora|veo ?\d?|kling|runway(ml)?|midjourney|pika labs|luma|hailuo|minimax|cgi|unreal engine|3d (render|animation|model)|fictional|not real|for entertainment purposes|synthetic|digitally (created|altered))\b/i;
const BAD=/\b(kids?|children|nursery|toddlers?|preschool|sing[- ]?along|songs?|rhymes?|cartoons?|animated|animation|for babies|learn(ing)? (animal|the|about)|abc|phonics|colou?ring|drawing|toys?|minecraft|roblox|fortnite|lego|plush|puppets?|story ?time|read aloud|lullaby|cocomelon|baby shark|ai generated)\b/i;
const CTX=/\b(wild|wildlife|nature|natural|animals?|species|habitat|safari|national park|reserve|sanctuary|zoo|aquarium|trail ?cam(era)?s?|camera traps?|game cam(era)?s?|footage|biologist|conservation|ecology|rainforest|jungle|forest|woods|ocean|sea|reef|river|creek|stream|lake|pond|swamp|wetlands?|desert|savann?ah?|arctic|antarctic|mountains?|swimming|feeding|hunting|foraging|mating|baby|babies|cubs?|pups?|calf|calves|juvenile|nest(ing)?|eggs?|underwater|diving|snorkel(ing)?|scuba|close ?up|in the wild|encounter|sighting|spotted|filmed|observed|birding|herping|nocturnal|predator|prey)\b/i;
const PROD=/\b(lures?|baits?|tackle|reels?|jigs?|crankbaits?|swimbaits?|spinners?|sportfisk\w*|angling|fishing (lure|rod|gear|tackle)|sofa|couch|furniture|mattress|recliner|drones?|fpv|quadcopter|rc|helicopter|toys?|lego|plush|model kit|figurines?|unboxing|price|sale|buy|shop(ping)?|store|products?|commercial|advert(isement)?|promo|software|plugin|synth|guitar|pedal|amplifier|sneakers?|jacket|backpack|kayak|knife|knives|rifles?|guns?|ammo|airsoft|laptop|smartphone|gameplay|gaming|mods?|trailer|teaser|official video|music video|lyrics|remix|cover|logo|font|wallpaper|tattoo|keyboard|headphones|speaker)\b|\b\w+\.(com|net|shop|store|in|bd|co)\b/i;
const COOK=/\b(recipes?|cook(s|ing|ed)?|catch (and|&|n) cook|grill(ed|ing)?|fried|frying|bbq|barbe?cue|smok(ed|ing) (meat|ribs|brisket)|mukbang|taste test|tasting|eating (raw|live)|kitchen|chef|cuisine|butcher(ing)?|skinning|deboning|fillet(ing)?|processing|delicious|tastes? like|street food|seafood|sushi|steak|jerky)\b/i;
const VLOG=/!!|\b(contest|pick your fav\w*|cutest|vlogs?|#shorts?|video ?\d+ of \d+|part ?\d+ of|prank|challenge|unboxing|haul|giveaway|subscribe|my (puppy|dog|cat|kitten|pet|hamster))\b/i;
const PET=/\b(puppy|puppies|kittens?|doggos?|dogs?|cats?|hamsters?|guinea pigs?)\b/i;
const PETOK=/\b(big cats?|wild ?cats?|bob ?cats?|cat ?fish|wild dogs?|prairie dogs?|raccoon dogs?|sea cats?|civet cats?|fishing cats?|sand cats?|leopard cats?|ring-?tailed cats?)\b/gi;
const shout=t=>{const l=t.replace(/[^A-Za-z]/g,'');return l.length>=12&&l.replace(/[^A-Z]/g,'').length/l.length>.6};
const TOPIC_BAD=/wiki\/(Food|Video_game|Action_game|Role-playing|Strategy_video|Simulation_video|Music|Humou?r|Film|Television_program|Fashion|Physical_attractiveness|Vehicle|Sport|Association_football|Professional_wrestling|Religion|Politics)/i;
const CUTOFF=Date.parse('2023-01-01'),BEFORE='2024-01-01T00:00:00Z',BEFORE_T=Date.parse(BEFORE);
const BADCAT=['1','10','17','20','25','26','27','28'];
const TRAILTXT=/\b(trail ?cam(era)?s?|camera traps?|game cam(era)?s?|wildlife cam(era)?s?|trap cam|browning|bushnell|spypoint|reconyx|stealth cam|night vision|infrared)\b/i;
const reE=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[- ]/g,'[- ]?');
const NRE={};
const nameRe=(n,sci)=>NRE[n+'|'+(sci||'')]||(NRE[n+'|'+(sci||'')]=new RegExp('\\b('+[n,...(D.ALIAS[n]||[]),sci].filter(Boolean).map(reE).join('|')+')(e?s)?\\b','i'));
const headRe=n=>new RegExp('\\b'+reE(n.split(' ').pop())+'(e?s)?\\b','i');
const dur=s=>{const m=/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(s||'')||[];return(+m[1]||0)*86400+(+m[2]||0)*3600+(+m[3]||0)*60+(+m[4]||0)};
const badTitle=(t,c)=>BAD.test(t)||BAD.test(c)||NAR.test(t)||AIT.test(t)||AIT.test(c);
const junk=(t,c,n)=>PROD.test(t)||PROD.test(c||'')||COOK.test(t)||VLOG.test(t)||shout(t)||(!/dog|cat|wolf|fox|coyote|dingo|jackal/i.test(n)&&PET.test(t.replace(PETOK,'')));
// channels.list item (part=snippet,statistics) -> 1 ok / 0 reject
function chanOk(c){const t0=Date.parse(c.snippet&&c.snippet.publishedAt),days=Math.max(1,(Date.now()-t0)/864e5),k=+(c.statistics&&c.statistics.videoCount)||0;return t0<CUTOFF&&k/days<1.5&&!AID.test(((c.snippet&&c.snippet.title)||'')+' '+((c.snippet&&c.snippet.description)||''))?1:0}
// videos.list item (part=contentDetails,status,snippet,statistics,topicDetails,player)
function vet(m,names,o){
 o=o||{};const sn=m.snippet||{},cat=sn.categoryId,chId=sn.channelId,tags=(sn.tags||[]).join(' '),desc=sn.description||'',title=sn.title||'',ch=sn.channelTitle||'',h=title+' '+tags+' '+desc.slice(0,800);
 if(o.ch&&o.ch[chId]!==1)return null;
 if(o.ban&&o.ban.has(chId))return null;
 const st=m.status||{};if(st.madeForKids||st.containsSyntheticMedia||st.embeddable===false||(st.privacyStatus&&st.privacyStatus!=='public'))return null;
 if(BADCAT.includes(cat))return null;
 if(!(+((m.statistics||{}).viewCount)>=3000))return null;
 if(TOPIC_BAD.test(((m.topicDetails||{}).topicCategories||[]).join(' '))||COOK.test(tags)||PROD.test(tags)||DESC.test(desc)||AID.test(desc+' '+tags))return null;
 const pub=Date.parse(sn.publishedAt)||0;if(!pub||pub>=BEFORE_T)return null;
 const d=dur((m.contentDetails||{}).duration);if(!d||d>600)return null;
 const sci=o.sci||{};
 const n=names.find(x=>nameRe(x,sci[x]).test(h))||((cat==='15'||cat==='19')&&names.find(x=>headRe(x).test(h)));
 if(!n||!(cat==='15'||CTX.test(h)))return null;
 if(badTitle(title,ch)||junk(title,ch,n))return null;
 const pl=m.player||{},ar=pl.embedWidth&&pl.embedHeight?Math.round(pl.embedWidth/pl.embedHeight*100)/100:0;
 return {id:m.id,t:title,c:ch,ch:chId,ar,d,p:pub,n,tr:TRAILTXT.test(h)?1:0};
}
return {VAR,TVAR,NOT,BEFORE,BEFORE_T,CUTOFF,TRAILTXT,AIT,AID,nameRe,headRe,dur,badTitle,junk,chanOk,vet};
})(FAUNA_DATA);
