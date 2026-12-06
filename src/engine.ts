export const intervals=[1,3,7,14,30,60];
export function review(previous:number, independent:boolean, hints:number, confidence:number, now=Date.now(), schedule=intervals){const index=independent&&hints===0&&confidence>=3?Math.min(previous+1,schedule.length-1):0;return {index,due:now+schedule[index]*86400000};}
export function plan(minutes:number){return [0.125,0.208333,0.5,0.083333].map(x=>Math.floor(minutes*x)).concat(minutes-[0.125,0.208333,0.5,0.083333].reduce((s,x)=>s+Math.floor(minutes*x),0));}
