import svp from './svp.js'
window.onhashchange=()=>location.reload();
let v=null;
try
{
	v=await (await fetch('https://raw.githubusercontent.com/31305/dl/refs/heads/master/2L/ssg/'+location.hash.slice(1)+'.json')).json()
}
catch(p)
{
	v={v:[70,2,71,44,5,71,66,3,75]};
}
const s=new svp();
while(1)await s.b(v);
