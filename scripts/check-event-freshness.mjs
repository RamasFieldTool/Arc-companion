export function validateEventHorizon(feed, now=Date.now()){
  if(!Array.isArray(feed?.conditions)||feed.conditions.length===0)throw new Error('missing conditions');
  let valid=0,latestEnd=0,latestEuropeEnd=0;
  for(const event of feed.conditions){
    if(!['major','minor'].includes(event?.type)||!event.conditionName||!event.mapDisplayName)continue;
    for(const [region,window] of Object.entries(event.regions||{})){
      const start=Date.parse(window?.start),end=Date.parse(window?.end);
      if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)continue;
      valid++;
      latestEnd=Math.max(latestEnd,end);
      if(region==='europe')latestEuropeEnd=Math.max(latestEuropeEnd,end);
    }
  }
  if(latestEnd<=now||latestEuropeEnd<=now)throw new Error('no unexpired event window for Europe');
  return `${valid} valid windows; Europe horizon ${new Date(latestEuropeEnd).toISOString()}`;
}
