"use strict";
const graph={"id":"CE-001","version":"1.0","directed":false,"weighted":false,"nodes":[{"id":"A","x":55,"y":75},{"id":"B","x":630,"y":345},{"id":"C","x":270,"y":165},{"id":"D","x":555,"y":345},{"id":"E","x":420,"y":60},{"id":"F","x":120,"y":230},{"id":"G","x":200,"y":55},{"id":"H","x":350,"y":275},{"id":"I","x":330,"y":25},{"id":"J","x":520,"y":155},{"id":"K","x":110,"y":125},{"id":"L","x":480,"y":255},{"id":"M","x":390,"y":155}],"edges":[["A","K"],["B","D"],["C","E"],["C","F"],["C","G"],["C","H"],["C","M"],["D","L"],["E","G"],["E","I"],["E","J"],["E","L"],["F","K"],["F","M"],["G","K"],["H","K"],["H","L"],["I","K"],["J","M"],["K","M"],["L","M"]]};
function compute(g){
 const n=g.nodes.length, ids=g.nodes.map(x=>x.id), a=ids.map(()=>[]), idx=new Map(ids.map((id,i)=>[id,i]));
 if(n<3||idx.size!==n||g.directed||g.weighted)throw Error("Expected simple undirected unweighted graph with n>=3");
 for(const [u,v] of g.edges){const i=idx.get(u),j=idx.get(v);if(i===undefined||j===undefined||i===j||a[i].includes(j))throw Error("Invalid edge");a[i].push(j);a[j].push(i)}
 const degree=a.map(x=>x.length/(n-1)),closeness=Array(n).fill(0),betweenness=Array(n).fill(0);
 for(let s=0;s<n;s++){const pred=ids.map(()=>[]),dist=Array(n).fill(-1),sigma=Array(n).fill(0),q=[s];dist[s]=0;sigma[s]=1;
  for(let k=0;k<q.length;k++){const v=q[k];for(const w of a[v]){if(dist[w]<0){dist[w]=dist[v]+1;q.push(w)}if(dist[w]===dist[v]+1){sigma[w]+=sigma[v];pred[w].push(v)}}}
  if(q.length!==n)throw Error("Graph must be connected");closeness[s]=(n-1)/dist.reduce((x,y)=>x+y,0);
  const delta=Array(n).fill(0);for(let k=q.length-1;k>=0;k--){const w=q[k];for(const v of pred[w])delta[v]+=sigma[v]/sigma[w]*(1+delta[w]);if(w!==s)betweenness[w]+=delta[w]}
 }
 for(let i=0;i<n;i++)betweenness[i]/=(n-1)*(n-2);
 let eigenvector=Array(n).fill(1/Math.sqrt(n)),converged=false;
 for(let t=0;t<10000;t++){const y=a.map((ns,i)=>eigenvector[i]+ns.reduce((sum,j)=>sum+eigenvector[j],0)),norm=Math.hypot(...y),next=y.map(v=>v/norm);const err=Math.max(...next.map((v,i)=>Math.abs(v-eigenvector[i])));eigenvector=next;if(err<1e-13){converged=true;break}}
 if(!converged)throw Error("Eigenvector iteration did not converge");
 return {degree,betweenness,closeness,eigenvector};
}
if(typeof module==="object"&&module.exports)module.exports={graph,compute};else window.Centralities=Object.freeze({graph,compute});
