// Static demo data for the MVP
const CIRCLES = [
  { id: "walk", name: "Walking", color: "#34d399", icon: "🚶" },
  { id: "gym",  name: "Gym",     color: "#60a5fa", icon: "🏋️" },
  { id: "swim", name: "Swimming",color: "#5eead4", icon: "🏊" },
  { id: "yoga", name: "Yoga",    color: "#f59e0b", icon: "🧘" },
  { id: "sport",name: "Sports",  color: "#f472b6", icon: "🏀" },
];

const MILESTONES = [
  // circle, title, target and points
  { id:"walk_1", circle:"walk", title:"Walk 1 km",      desc:"Get moving with an easy 1 km walk.", target:1, unit:"km", level:1, points:50 },
  { id:"walk_5", circle:"walk", title:"Walk 5 km",      desc:"Build consistency.",                  target:5, unit:"km", level:2, points:120 },
  { id:"walk_10",circle:"walk", title:"Walk 10 km",     desc:"Big step forward.",                   target:10,unit:"km", level:3, points:250 },

  { id:"gym_1",  circle:"gym",  title:"Gym 30 mins",    desc:"Any strength session counts.",        target:30,unit:"min",level:1, points:60 },
  { id:"gym_5",  circle:"gym",  title:"Gym 5 sessions", desc:"Commit to a routine.",                target:5, unit:"sessions",level:2, points:180 },

  { id:"swim_500",circle:"swim",title:"Swim 500 m",     desc:"Warm up laps.",                        target:0.5,unit:"km", level:1, points:80 },
  { id:"swim_1k", circle:"swim",title:"Swim 1 km",      desc:"Keep it steady.",                      target:1, unit:"km", level:2, points:160 },

  { id:"yoga_3", circle:"yoga", title:"3 Yoga sessions",desc:"Mobility & breath.",                   target:3, unit:"sessions",level:1, points:70 },

  { id:"sport_2",circle:"sport",title:"2 Sport games",  desc:"Any sport you like.",                  target:2, unit:"games",level:1, points:70 },
];

// tiny helpers
const byCircle = cid => MILESTONES.filter(m => m.circle === cid);
