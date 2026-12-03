import vp from './vp.js';
const v=new vp();
const vvss=document.createElement('style');
vvss.textContent=`
	@keyframes ndg{
	from{opacity:1;}
	to{opacity:0;}
	}
`;
document.head.appendChild(vvss);
const pt=(p)=>v.dk().then(()=>
{
	document.documentElement.style.userSelect="none";
	document.body.style.touchAction='none';
	document.body.style.display='grid';
	document.body.style.placeItems='center';
	document.body.style.height='100dvh';
	document.oncontextmenu=(p)=>p.preventDefault()
	const ng=document.createElement('div');
	ng.style='opacity:1;display:block;position:absolute;border-radius:50%;background-color:white;width:20px;height:20px'
	document.body.appendChild(ng);
	const bg=document.createElement('div');
	bg.style='opacity:0;display:block;position:absolute;border-radius:50%;border:5px solid white;width:60px;height:60px'
	document.body.appendChild(bg);
	const psk=()=>{ng.style.transform='';bg.style.opacity=0;}
	let s1=0,s2=0,kk=null;
	const pvk=async(p)=>{ng.style.animation='';ng.style.opacity=0;await v.svb(p);ng.style.opacity=1;}
	let pv=null;
	const vk=(p)=>{pv=p;return pvk(p);}
	p.vk=vk;
	const mpk=async()=>{
		if(ng.style.animation===''&&pv)await pvk(pv);
		else
		{
			if(p.mv)await pvk([5,75]);
			if(p.mpk)await p.mpk();
		}
		ng.style.opacity=1;
		if(!pv)return;
		ng.style.animation='ndg 2s ease-out forwards';
		ng.onanimationend=async()=>{psk();await pvk([51,8,75]);ng.style.animation='';}
	};
	const npk=async()=>{if(pv)await pvk([70,2]);if(p.npk)p.npk();};
	document.onpointerdown=()=>{if(ng.style.opacity==0)return;bg.style.opacity=1;s1=0;s2=0;};
	document.onpointermove=(p)=>{if(bg.style.opacity==1)
	{
		s1+=p.movementX;s2+=p.movementY;
		ng.style.transform=`translate3d(${s1}px,${s2}px,0)`;
		if(s1*s1+s2*s2>400)
		{
			psk();
			npk();
		}
	}}
	document.onpointerup=()=>{console.log('tk');if(bg.style.opacity==0)return;psk();mpk()}
	document.onpointerout=()=>{console.log('bk');psk();};
	document.onkeydown=(p)=>
	{
		if(v.bs||kk)return;
		psk();
		if(p.code==='Enter'||p.code==='KeyM')mpk();
		else if(p.code==='Escape'||p.code=='KeyN')npk();
	}	
	p.sp=()=>
	{
		document.onpointerdown=null;
		document.onpointerup=null;
		document.onpointerout=null;
		document.onpointermove=null;
		document.onkeydown=null;
	}
});
export default pt;
