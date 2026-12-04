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
	let pv=0;
	while(1)
	{
		let t=1;
		if(pv||v.v)
		{
			await p.vk(v.v||v.vbv);
			t=await mt.p(p);
			if(!v.t||!t)return t;
		}
		pv=1;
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
const svp=class
{
	async b(v)
	{
		if(!this.p)
		{
			this.p={};
			await pt(this.p);
			await mt.p(this.p);
		}
		return await vnv(v,this.p);
	}
}
export default svp;

