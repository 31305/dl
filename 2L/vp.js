import vm from './vm.js'
const vp=class
{
	bs=false;
	vp=null;
	pv=null;
	dss=false;
	svb=async(s,nb=0)=>
	{
		if(nb&&this.bs)return;
		this.pv=s;
		if(this.bs)return;
		while(this.pv)
		{
			const s=this.pv;
			this.pv=null;
			if(!s[0].length)await this.b(s)
			else for(const ps of s)await this.b(ps)
		}
	}
	dk()
	{
		return new Promise((p,d)=>
		{
			vm({dk:p,vppk:()=>{this.bs=false;if(this.vp!=null)this.vp()}}).then(p=>this.p=p);
		});
	}
	b(v)
	{
		return new Promise((pd,d)=>
		{
			if(this.bs||this.p==undefined)d();
			this.bs=true;
			this.vp=()=>{this.vp=null;pd();}
			this.p.ccall('dssv',null,['number'],[this.dss]);
			this.p.ccall('jb',null,['array','number'],[new Uint8Array(v),v.length]);
		});
	}
}
let v=null;
export const vd=async()=>{if(!v)v=(async()=>{const v=new vp();await v.dk();return v;})();return v=await v;}
export default vp;

