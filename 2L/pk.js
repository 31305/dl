const ps=Array.from({length:125},()=>({vk:0}));
const pdvk=5;
const ctn=(()=>
{
	let n=0;
	let k=1;
	do{n+=1;k*=pdvk;}while(k<ps.length)
	return n;
})()
let ng=Array(ctn+1).fill(0);
ng[0]=ps.length;
const snsvv=()=>
{
	const spv=(p,d,nvk)=>
	{
		const tp=p==d?ps[p]:ps.splice(p,1)[0];
		ng[nvk]++;
		ng[tp.vk]--;
		tp.vk=nvk;
		if(p!=d)ps.splice(d,0,tp);
	}
	const pvk=ps[0].vk;
	const nvk=Math.min(pvk+1,ctn);
	spv(0,Math.min(pdvk**nvk-1,ps.length),nvk);
}
let s=0;
let k=0;
const nl=0;
if(1)while(ng[ctn]<ps.length)
{
	if(ps[0].vk!=0)s++;
	else if(s!=0)
	{
		if(nl)process.stdout.write(s.toString()+' ')
		s=0;
	}
	if(ps[0].vk)console.log(pdvk**ps[0].vk,k-ps[0].k);
	ps[0].k=k;
	snsvv();
	k++;
}
if(s!=0)
{
	if(nl)process.stdout.write(s.toString()+' ')
	s=0;
}
console.log(k)
