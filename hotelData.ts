export const office={name:'Офис',address:'Казань, ул. Баумана, 36',lat:55.793019,lon:49.109774};
export const hotelOptions=[
 {name:'Venera Kazan City Hotel',image:'./assets/flow/5/2362f.png',rating:'9,8',distance:'100 м',address:'ул. Московская, 35',lat:55.788975,lon:49.108363,offset:[-64,28]},
 {name:'DION INN Отель',image:'./assets/flow/5/3ec96.png',rating:'9,2',distance:'250 м',address:'ул. Алексея Козина, 3',lat:55.814598,lon:49.14135,offset:[20,0]},
 {name:'Ramada by Wyndham Kazan City Centre',image:'./assets/flow/5/1b6d9.png',rating:'9,8',distance:'1 км',address:'ул. Чернышевского, 39',lat:55.788851,lon:49.10464,offset:[-94,-24]},
 {name:'Ногай',image:'./assets/flow/5/47f6f.png',rating:'9,2',distance:'600 м',address:'ул. Профсоюзная, 16Б',lat:55.791511,lon:49.114966,offset:[86,-26]},
 {name:'Миллениум Панорама',image:'./assets/flow/5/74d2b.png',rating:'9,5',distance:'500 м',address:'ул. Фатыха Амирхана, 1И',lat:55.8117,lon:49.1322,offset:[-72,10]},
 {name:'Казань Гранд Отель',image:'./assets/flow/5/9b506.png',rating:'9,2',distance:'1 км',address:'ул. Университетская, 7',lat:55.787873,lon:49.119959,overLimit:true,offset:[85,35]}
];
export function distanceToOffice(h){const r=Math.PI/180;const a=Math.sin((h.lat-office.lat)*r/2)**2+Math.cos(h.lat*r)*Math.cos(office.lat*r)*Math.sin((h.lon-office.lon)*r/2)**2;const m=6371000*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));return m<1000?`${Math.round(m/50)*50} м`:`${(m/1000).toFixed(1).replace('.',',')} км`}
