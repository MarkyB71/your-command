/* What has to be flown in? (Mark, 4 Dec 2026 – LIVE, tested on ?beta=1) – ONE shared check for every page that asks
   "can this rock make it, and if not, what must I fly in?" (Construction planner propellant line, Travel refuel list, …).
   Counts: raws the rock can mine, anything in storage on the rock, and every recipe whose building is working there,
   all the way down the chain. If it still can't be made, it lists the fewest items to fly in
   (e.g. Hydrogen Propellant on TRCS CMS: Water gives the Hydrogen, but Nitrogen and Sulfur Dioxide have to come in).
   window.YICFLYIN(rockId, productId, opts) → {make:true|false, fly:[product ids]}   (fly is [] when make is true)
     opts.st   – stock map {productId: amount} to use instead of the rock's own stock
     opts.skip – product ids whose stock is NOT counted (e.g. ['170'] when the page checks propellant stock itself)
   window.YICFLYINTXT(rockId, productId, opts) → "Nitrogen, Sulfur Dioxide" ('' when nothing to fly in) */
(function(){
  const Y=()=>window.YIC||{};
  const canMine=(a,r)=>{const c=(a&&a.Celestial)||{},y=Y();if((c.scanStatus||0)>=4&&c.abundances&&y.astAbund)return(y.astAbund(c.abundances)[r]||0)>0;
    const sp=(y.SPEC||{})[c.celestialType];return!!(sp&&sp[1].includes(+r))};
  window.YICFLYIN=function(rock,prod,opts){opts=opts||{};prod=String(prod);
    const y=Y(),D=y.D||{},R=window.YICREC,P=window.YICPROCS;if(!R||!P)return{make:false,fly:[prod]};
    const ast=(D.owned||[]).find(x=>+x.id===+rock)||{id:+rock};
    let st=opts.st;if(!st){const i=(y.asts||[]).findIndex(a=>+a.id===+rock);st=i<0?{}:((y.tot||[])[i]||{})}
    const skip=new Set((opts.skip||[]).map(String));
    const fac={};(D.allB||[]).forEach(b=>{const B=b.Building;if(!B||B.status!==3)return;
      if((((b.Location||{}).locations||[]).find(x=>x.label===3)||{}).id===ast.id)fac[B.buildingType]=1});
    const has=pt=>!!fac[R.FBT[pt]];
    /* everything this rock can get: stock + mining, then keep adding whatever a working building can make from those */
    const ok={};for(const k in st)if(+st[k]>0&&!skip.has(String(k)))ok[k]=1;for(let k=1;k<=22;k++)if(canMine(ast,k))ok[k]=1;
    const RP=P.filter(r=>has(r[1]));for(let ch=1;ch;){ch=0;RP.forEach(([,,inp,out])=>{if(Object.keys(inp).every(k=>ok[k]))for(const o in out)if(!ok[o]){ok[o]=1;ch=1}})}
    if(ok[prod])return{make:true,fly:[]};
    /* can't: follow the recipes down and keep the route with the fewest items to fly in */
    const go=(p,anc)=>{if(ok[p])return[];if(anc.length>=6)return[p];let best=null;
      (R.MK[p]||[]).forEach(([,pt,inp])=>{if(!has(pt)||Object.keys(inp).some(k=>k===p||anc.includes(k)))return;
        const n=new Set();Object.keys(inp).forEach(k=>go(k,anc.concat(p)).forEach(x=>n.add(x)));if(!best||n.size<best.size)best=n});
      return best?[...best]:[p]};
    return{make:false,fly:go(prod,[])}};
  window.YICFLYINTXT=function(rock,prod,opts){const r=window.YICFLYIN(rock,prod,opts),pn=Y().pn;
    return r.fly.map(id=>pn?pn(id):('Product '+id)).join(', ')};
})();
