import dsnm from './dsnm.js';
import ps from './ps.js';
const ss=(n)=>
{
	return new Promise((p,d)=>
	{
			
		let v=document.createElement('script');
		v.src=n;
		v.async=false;
		v.onload=p;
		document.body.appendChild(v);
	});
}
Promise.all([ss('nlv.js'),import('./vp.js')]).then(p=>{const v=new p[1].default();v.dk().then(p=>
{
	if(Number(location.hash.slice(1)))
	{
		const k=Number(location.hash.slice(1))
		ps.push(...ps.splice(0,k-1))
	}
	const pdvk=5;
	const ctn=(()=>
	{
		let n=0;
		let k=1;
		do{n+=1;k*=pdvk;}while(k<ps.length)
		return n;
	})()
	const cp=document.createElement('canvas');
	cp.n=ps.length.toString().length+2
	if(!(cp.n%2))cp.n++;
	console.log(cp.n)
	cp.v1=8*cp.n+4;
	cp.v2=8*(ctn+2)+4;
	const mnl=(m)=>'calc('+m.toString()+' *var(--m))';
	cp.style.objectFit='contain'
	cp.style.display='inline-block'
	cp.style.width=mnl(cp.v1);
	cp.style.height=mnl(cp.v2);
	cp.style.margin=mnl(1)
	cp.width=cp.v1;
	cp.height=cp.v2;
	cp.style.imageRendering='pixelated';
	const pv=cp.getContext('2d');
	const lv=nlv();
	const knl=(s,k,s1,s2)=>
	{
		k=k.charCodeAt(0)
		if(lv[k]==null)return;
		for(let pk=0;pk<8;pk++)
			for(let ppk=0;ppk<8;ppk++)
			{
				const v=lv[k][pk]&(1<<(7-ppk))
				if(v)s.fillRect(s1+ppk,s2+pk,1,1)
			}
	}
	const ssv='#222'
	pv.fillStyle=ssv;
	pv.fillRect(0,0,cp.width,cp.height)
	const nlk=(n,dg=0)=>
	{
		pv.fillStyle=ssv;
		pv.fillRect(0,2+dg*8,cp.width,8);
		pv.fillStyle='white';
		for(let k=0;k<n.length;k++)knl(pv,n[n.length-1-k],cp.width-10-k*8,2+dg*8)
	}
	document.oncontextmenu=(p)=>p.preventDefault()
	document.body.style.display='grid';
	document.body.style.width='100dvw';
	document.body.style.height='100dvh';
	document.body.style.placeItems='center';
	const sd=document.createElement('div');
	sd.style.display='grid';
	sd.style.placeItems='center';
	sd.style.lineHeight=0
	sd.appendChild(cp);
	const psd=document.createElement('div');
	psd.style.whiteSpace='nowrap';
	const csgb=document.createElement('span');
	csgb.className='cb';
	const cds=document.createElement('div');
	cds.style=`margin:calc(1*var(--m));border:var(--m) solid white;display:none;
		place-items:center;width:calc(32*var(--m));height:calc(32*var(--m))`;
	cds.appendChild(csgb);
	const cm=document.createElement('img');
	cm.style.display='none';
	cm.style.userSelect='none';
	cm.style.objectFit='cover';
	cm.style.imageRendering='auto';
	cm.style.width=mnl(30);
	cm.style.height=mnl(30);
	cm.draggable=false;
	cds.appendChild(cm);
	sd.appendChild(cds);
	sd.appendChild(psd);
	sd.style.margin=0;
	sd.style.textAlign='center'
	const nsk=(n)=>
	{
		n.width=12;
		n.height=12;
		n.style.width=mnl(12);
		n.style.height=mnl(12);
		n.style.display='inline-block'
		n.style.borderWidth=mnl(1);
		n.style.margin=mnl(1)
		n.style.borderStyle='solid'
		n.className='nv';
		n.style.imageRendering='pixelated';
		n.pv=n.getContext('2d');
		n.pv.fillStyle=ssv
		n.pv.fillRect(0,0,12,12)
	}
	const nsnl=(s,n,sv=0)=>
	{
		s.pv.fillStyle=sv?'yellow':'white'
		knl(s.pv,n,2,2)
	}
	const vvss=document.createElement('style');
	vvss.textContent=`
	.cb{
		width:calc(10 * var(--m));
		height:calc(10 * var(--m));
		border:calc(1 * var(--m)) solid #FFF;
		border-bottom-color:transparent;
		border-radius:50%;
		display:inline-block;
		box-sizing:border-box;
		animation:ck 1s linear infinite;
	}
	@keyframes ck{
		0%{
			transform:rotate(0deg);
		}
		100%{
			transform:rotate(360deg);
		}
	}
	.nv{
		border-color:white;
	}
	@media (hover:hover) and (pointer:fine){.nv{cursor: pointer;}}
	.nv:active{
		filter:invert(var(--nvvpv, 0));
		border-color:var(--nvpv, black);
	}
	`;
	document.head.appendChild(vvss);
	const pn=document.createElement('canvas');
	const nn=document.createElement('canvas');
	const mn=document.createElement('canvas');
	const bs=document.createElement('canvas');
	const npks=(k)=>()=>
	{
		if(v.bs)return;
		bs.style.filter='invert(1)'
		k().then(()=>
		{
			bs.style.filter=''
		})
	}
	let ng=Array(ctn+1).fill(0);
	ng[0]=ps.length
	let vc=0
	const pnlk=()=>
	{
		for(let k=0;k<=ctn;k++)
		{
			let l=ng[k].toString()+((k==ps[0].vk||(ps[0].vk==null&&k==0))&&vc?'~':' ')
			if(k==ctn)l='#'+l.padStart(ps.length.toString().length+1)
			nlk(l,k==ctn?k+1:k)
		}
		mn.style.display=vc?'inline-block':'none';
		nn.style.display=mn.style.display;
		if(!(vc&&ps[0].cd))
		{
			window.dcksk=0;
			cds.style.display='none';
		}
		const cvs=120;
		const sr=()=>
		{
			const k=ps[0].cd;
			window.dcksk=k;
			cds.style.display='inline-grid';
			csgb.style.display='';
			cm.style.display='none';
			return dsnm(k,cvs).then(p=>
			{
				cm.src=p;
				cm.onload=()=>
				{
					URL.revokeObjectURL(p);
					if(dcksk==k)
					{
						cm.style.display='';
						csgb.style.display='none';
					}
				}
			}).catch((p)=>{if(dcksk==k)csgb.style.display='none';throw(p);})
		}
		cds.onclick=()=>{if(csgb.style.display=='none'&&cm.style.display=='none')sr();}
		(vc&&ps[0].cd&&(!window.dcksk||window.dcksk!=ps[0].cd)?sr():Promise.resolve()).then(()=>
			{for(let pk=1;pk<5&&pk<ps.length;pk++)if(ps[pk].cd)dsnm(ps[pk].cd,cvs,0);})
	}
	nlk('-'.repeat(ps.length.toString()+2),ctn)
	const snsvv=(p,d)=>
	{
		const sns=Boolean(p)==Boolean(d)
		const pd=ps[0].vk==null;
		if(ps[0].vk==null)ps[0].vk=0;
		const spv=(p,d,nvk)=>
		{
			const tp=p==d?ps[p]:ps.splice(p,1)[0];
			ng[nvk]++;
			ng[tp.vk]--;
			tp.vk=nvk;
			if(p!=d)ps.splice(d,0,tp);
		}
		if(sns)
		{
			const pvk=ps[0].vk;
			const nvk=(pd&&1)?ctn:Math.min(pvk+1,ctn);
			spv(0,location.hash.endsWith('.')?ps.length:Math.min(pdvk**nvk-1,ps.length),nvk);
			if(ng[ctn]==ps.length&&pvk!=nvk)vc=0
		}
		else
		{
			spv(0,0,0);
			if(!pd)for(let k=1;k<pdvk&&k<ps.length;k++)
			{
				if(ps[k].vk>0)spv(k,k,0);
				else if(ps[k].vk==null&&ng[0]<ps.length)
				{
					let pk=ps.length-1;
					if(ps[pk].vk==null)pk=k;
					while(ps[pk].vk==null)pk++;
					spv(pk,k,0);
				}
			}
		}
		pnlk();
		return sns?Promise.resolve():v.b([70,2])
	}
	const pkpv=[71,16,44,66,8,77];
	const svb=async(s)=>
	{
		if(!s[0].length)await v.b(s)
		else for(const ps of s)await v.b(ps)
	}
	const pnk=npks(async()=>
	{
		if(!vc){vc=1;pnlk()}
		await svb(ps[0].p)
	})
	const nnk=npks(()=>v.b([70,2]).then(()=>vc?snsvv(0,ps[0].s).then(()=>svb(vc?ps[0].p:pkpv)):Promise.resolve()))
	const mnk=npks(()=>v.b([5,75]).then(()=>vc?snsvv(1,ps[0].s).then(()=>svb(vc?ps[0].p:pkpv)):Promise.resolve()))
	document.addEventListener('keydown',(p)=>
	{
		if(p.code=='Space'||p.key=='?'||p.code=='Slash'||p.code=='Enter')pnk()
		else if(p.code=='KeyX'||p.code=='ArrowUp')nnk()
		else if(p.code=='KeyO'||p.code=='ArrowDown')mnk()
	})
	nsk(bs);
	bs.className=''
	bs.style.borderColor=ssv
	if(0)psd.appendChild(bs);
	nsnl(bs,'"',0)
	nsk(pn);
	psd.appendChild(pn);
	nsnl(pn,'?')
	pn.onclick=pnk
	nsk(nn);
	psd.appendChild(nn);
	nsnl(nn,'x')
	nn.onclick=nnk
	nsk(mn);
	psd.appendChild(mn);
	nsnl(mn,'o')
	mn.onclick=mnk
	document.body.appendChild(sd);
	const pvsk=()=>
	{
		const mm=4;
		document.body.style.setProperty('--m',mm.toString()+'px');
		const vk=.9
		const nm=mm*Math.min(1,Math.min(window.innerHeight*vk/sd.offsetHeight,window.innerWidth*vk/sd.offsetWidth))
		if(nm!=mm)document.body.style.setProperty('--m',nm.toString()+'px');
	}
	pvsk();
	window.addEventListener("resize",pvsk);
	pnlk()
})})
