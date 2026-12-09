export const rooms=[
 {name:'Стандарт',description:'С двуспальной кроватью',summary:'Стандарт с двуспальной кроватью',area:22,beds:1,image:'./assets/flow/6/925f6.png'},
 {name:'Стандарт',description:'С двумя односпальными кроватями',summary:'Стандарт с двумя односпальными кроватями',area:24,beds:2,image:'./assets/flow/6/1bd08.png'}
];
export const flightOptions=[
 {name:'Utair',airline:'./assets/flow/4/0e08c.png',departure:'07:40',arrival:'09:20',baggage:'Ручная кладь 5 кг',overLimit:false},
 {name:'Победа',airline:'./assets/flow/4/cb91a.png',departure:'08:00',arrival:'09:40',baggage:'Ручная кладь · 1 место',overLimit:false},
 {name:'S7 Airlines',airline:'./assets/flow/4/31fc8.png',departure:'06:55',arrival:'08:35',baggage:'Ручная кладь 10 кг',overLimit:true},
 {name:'S7 Airlines',airline:'./assets/flow/4/a6cfa.png',departure:'06:55',arrival:'08:35',baggage:'Ручная кладь 10 кг',overLimit:true}
].map(item=>({...item,returnDeparture:'17:20',returnArrival:'19:10',returnAirline:'./assets/flow/4/469da.png'}));

export const bundleOptions=[
 {hotelIndex:0,departure:'07:30',arrival:'09:10',airline:'8581a.png',returnDeparture:'17:20',returnArrival:'19:10',returnAirline:'2cb92.png',baggage:'Ручная кладь · 1 место'},
 {hotelIndex:1,departure:'09:40',arrival:'11:20',airline:'284e7.png',returnDeparture:'17:20',returnArrival:'19:10',returnAirline:'2cb92.png',baggage:'Ручная кладь 5 кг'},
 {hotelIndex:4,departure:'06:40',arrival:'08:20',airline:'284e7.png',returnDeparture:'13:20',returnArrival:'15:10',returnAirline:'2cb92.png',baggage:'Ручная кладь 5 кг'},
 {hotelIndex:4,departure:'06:40',arrival:'08:20',airline:'a655b.png',returnDeparture:'13:20',returnArrival:'15:10',returnAirline:'1a5d2.png',baggage:'Ручная кладь 5 кг'}
].map(item=>({...item,airline:'./assets/flow/2/'+item.airline,returnAirline:'./assets/flow/2/'+item.returnAirline}));
