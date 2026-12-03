import pt from './pt.js'
const mt=
{
	async p(p)
	{
		if(this.ppk)this.ppk();
		return new Promise((pk,d)=>
		{
			p.mpk=()=>new Promise((ppk)=>{this.ppk=ppk;pk(1);})
			p.npk=()=>new Promise((ppk)=>{this.ppk=ppk;pk(0);})
		});
	}
}
const vnv=async(v,p)=>
{
	while(1)
	{
		await p.vk(v.v);
		let t=await mt.p(p);
		if(!v.t||!t)return t;
		let k=0;
		while(k<v.t.length)
		{
			t=await vnv(v.t[k],p);
			if(t||v.t[k].t)k++;
			else break;
		}
		if(t)return 1;
	}
}
const svp=async(v,sc=0)=>
{
	const p={};
	await pt(p);
	await mt.p(p)
	let t=0;
	while(sc)t=await vnv(v,p);
	return t;
}
export default svp;

