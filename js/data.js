export const people=[
 {name:'Ravi',x:-20,z:-13,color:0xe9a24b,role:'Food stall owner',mission:'first',intro:'New rider in town? I have a fresh order for the house near the market.'},
 {name:'Meera',x:17,z:-11,color:0x9873ba,role:'Resident',intro:'The streets have been unusually quiet today. Have you noticed?'},
 {name:'Kabir',x:-8,z:17,color:0x4c9fa7,role:'Rider',mission:'race',intro:'Think you can ride the riverside circuit faster than me?'},
 {name:'Mr. Sen',x:28,z:20,color:0x6681a3,role:'Mechanic',intro:'A good bicycle is all about the parts. Want to see my upgrades?'},
 {name:'Asha',x:-23,z:3,color:0xd36c65,role:'Store owner',mission:'missing',intro:'A parcel came in with an address, but nobody is answering.'}
];
export const jobs={
 first:{title:'First Delivery',giver:'Ravi',pickup:[-18,-13],dest:[16,-12],recipient:'Meera',item:'Food parcel',coins:50,rep:10},
 missing:{title:'The Missing Parcel',giver:'Asha',pickup:[-22,3],dest:[21,-4],item:'Unclaimed parcel',coins:80,rep:12},
 race:{title:'Race Against Time',giver:'Kabir',points:[[-8,17],[6,23],[18,25],[3,32],[-12,26]],seconds:55,coins:100,rep:15},
 food:{title:'Market Regular',giver:'Ravi',pickup:[-18,-13],dest:[13,5],recipient:'House 04',item:'Lunch order',coins:35,rep:4,repeat:true},
 spare:{title:'Mechanic’s Spare Part',giver:'Mr. Sen',pickup:[26,25],dest:[28,20],recipient:'Mr. Sen',item:'Spare part',coins:45,rep:5},
 letter:{title:'Riverside Letter',giver:'Meera',pickup:[17,-11],dest:[-8,26],recipient:'Riverside bench',item:'Letter',coins:40,rep:5},
 station:{title:'Station Rush',giver:'Asha',pickup:[-5,-27],dest:[13,5],recipient:'House 04',item:'Station parcel',coins:65,rep:8,seconds:90}
};
export const upgrades=[{name:'Improved tires',cost:40},{name:'Better drivetrain',cost:65},{name:'Delivery bag',cost:35}];
export const districts=[['Old Market',-20,-8],['Residential',18,-5],['Riverside',-5,28],['Station',-5,-27],['Downtown',2,-7],['Industrial',27,20]];
