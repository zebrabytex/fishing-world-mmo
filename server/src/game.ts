import { Rarity, Weather } from '@prisma/client';
export const RODS = [
 {tier:1,name:'Cần tre',power:10,luck:0,maxWeight:5,upgradeCost:0},
 {tier:2,name:'Cần sắt',power:22,luck:2,maxWeight:15,upgradeCost:1500},
 {tier:3,name:'Cần bạc',power:40,luck:5,maxWeight:35,upgradeCost:5000},
 {tier:4,name:'Cần vàng',power:65,luck:10,maxWeight:70,upgradeCost:15000},
 {tier:5,name:'Cần kim cương',power:95,luck:18,maxWeight:130,upgradeCost:50000},
 {tier:6,name:'Cần thần thoại',power:140,luck:30,maxWeight:250,upgradeCost:150000}
];
export const BAITS:Record<string,{name:string;luck:number;cost:number}>={WORM:{name:'Giun đất',luck:0,cost:10},SHRIMP:{name:'Tôm',luck:4,cost:35},MINNOW:{name:'Cá con',luck:8,cost:80},GOLD:{name:'Mồi vàng',luck:18,cost:250},MYSTIC:{name:'Mồi thần bí',luck:35,cost:700}};
const pool:Record<string,Array<{species:string;rarity:Rarity;min:number;max:number;value:number;weight:number}>>={
 forest:[{species:'Cá rô',rarity:Rarity.COMMON,min:.2,max:2,value:20,weight:55},{species:'Cá chép',rarity:Rarity.UNCOMMON,min:1,max:8,value:55,weight:25},{species:'Cá trắm',rarity:Rarity.RARE,min:2,max:18,value:150,weight:12},{species:'Cá lóc bạc',rarity:Rarity.EPIC,min:5,max:35,value:500,weight:6},{species:'Kim long',rarity:Rarity.LEGENDARY,min:8,max:70,value:1800,weight:2}],
 coral:[{species:'Cá hề',rarity:Rarity.COMMON,min:.2,max:2,value:25,weight:50},{species:'Cá ngừ',rarity:Rarity.UNCOMMON,min:2,max:12,value:90,weight:28},{species:'Cá kiếm',rarity:Rarity.RARE,min:5,max:30,value:250,weight:14},{species:'Cá mập xanh',rarity:Rarity.EPIC,min:15,max:80,value:900,weight:6},{species:'Cá voi cổ đại',rarity:Rarity.MYTHIC,min:40,max:180,value:9000,weight:2}],
 ice:[{species:'Cá trắng',rarity:Rarity.COMMON,min:.3,max:3,value:30,weight:52},{species:'Cá hồi tuyết',rarity:Rarity.UNCOMMON,min:2,max:12,value:100,weight:27},{species:'Cá tầm',rarity:Rarity.RARE,min:5,max:35,value:300,weight:14},{species:'Cá băng',rarity:Rarity.EPIC,min:12,max:75,value:1000,weight:6},{species:'Long băng',rarity:Rarity.LEGENDARY,min:25,max:130,value:3000,weight:1}],
 moon:[{species:'Cá phát sáng',rarity:Rarity.UNCOMMON,min:1,max:6,value:100,weight:45},{species:'Cá sao',rarity:Rarity.RARE,min:3,max:20,value:350,weight:30},{species:'Cá nguyệt',rarity:Rarity.EPIC,min:8,max:50,value:1200,weight:18},{species:'Thủy long',rarity:Rarity.MYTHIC,min:30,max:150,value:10000,weight:7}]
};
export const LAKES=[{id:'forest',name:'Hồ Rừng Xanh',description:'Hồ yên bình dành cho ngư dân mới.',minLevel:1},{id:'coral',name:'Biển San Hô',description:'Vùng biển nhiệt đới với cá săn mồi.',minLevel:3},{id:'ice',name:'Hồ Băng Giá',description:'Mặt hồ lạnh giá, cá khỏe và nặng.',minLevel:5},{id:'moon',name:'Hồ Nguyệt Ảnh',description:'Hồ ma thuật chỉ dành cho cao thủ.',minLevel:8}];
export const WEATHER_MULTIPLIER:Record<Weather,number>={SUNNY:1,RAIN:1.25,FOG:1.35,STORM:1.6,NIGHT:1.2};
export function chooseFish(lakeId:string,luck:number,weather:Weather){const source=pool[lakeId]??pool.forest;const bonus=luck+(weather==='STORM'?12:weather==='FOG'?8:weather==='RAIN'?5:weather==='NIGHT'?3:0);const adjusted=source.map((f,i)=>({...f,weight:f.weight*(1+bonus*i/30)}));const total=adjusted.reduce((s,f)=>s+f.weight,0);let r=Math.random()*total;for(const f of adjusted){r-=f.weight;if(r<=0)return f;}return adjusted[0];}
export const rollWeight=(min:number,max:number)=>Math.round((min+Math.random()*(max-min))*100)/100;
export const dateKey=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date());
