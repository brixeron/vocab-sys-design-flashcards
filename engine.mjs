export function nextReview(previous,score,now){const day=86400000,intervals=[1,3,7,14,30,60,120];const stage=previous?.stage||0;if(score===0)return {score,stage:0,due:now};if(score===1)return {score,stage,due:now+day};if(score!==2)throw Error("Invalid score");if(previous&&previous.due>now)return {score,stage,due:previous.due};const next=Math.min(stage+1,intervals.length);return {score,stage:next,due:now+intervals[next-1]*day};}

export function selectQueue(cards,reviews,mode,now){if(mode==="all")return cards.map(c=>c.id);if(mode==="missed")return cards.filter(c=>reviews[c.id]&&reviews[c.id].score<2).map(c=>c.id);return cards.filter(c=>!reviews[c.id]||reviews[c.id].due<=now).sort((a,b)=>{const x=reviews[a.id],y=reviews[b.id];return (x?0:1)-(y?0:1)||(x?.due||0)-(y?.due||0);}).map(c=>c.id);}

export function parseFocus(hash,ids){if(!hash.startsWith("#focus="))return null;let raw;try{raw=decodeURIComponent(hash.slice(7));}catch{return [];}return [...new Set(raw.split(",").filter(id=>ids.has(id)))];}

// null = not a priority link; valid empty list explicitly clears a previous import.
export function parsePriority(hash,ids){if(!hash.startsWith("#priority="))return null;let raw;try{raw=decodeURIComponent(hash.slice(10));}catch{return {ids:[],invalid:true};}if(!raw)return {ids:[],invalid:false};const parts=raw.split(",");return {ids:[...new Set(parts.filter(id=>ids.has(id)))],invalid:parts.some(id=>!ids.has(id))};}
