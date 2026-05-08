class name {
    constructor(parameters) {
        
    }
}
// Plant Growth Control System
const PI = 3.1415;
const radius = 5;

// Total Area of plant container
const container_area = PI*(radius * radius); //78.5375000001
//Each plant requires a space of 0.8 meters
//The area i starting with 20 plants 
//The plants double in number every week

//alogorthim is to determine plant gorwth in x amount of weeks ,
let weeks =1;
let num_plants =20;
let plant_area =0.8;


const max_plant = Math.floor (container_area/plant_area);
console.log(max_plant)

let future_plants = num_plants * (2 ** weeks);

console.log("Maximum Plants:", max_plant);

//Function to calculate growth
function plantGrowth(weeks) {

// Plant double every week
let future_plants = starting_plants * (2** weeks);

comsole.log('\nAfter ${weeks} week(s)');
console.log("Plant Count; future _plants")
}

//Decision Making
if (future_plants > max_plant * 0.8) {
    console.log("Action: Prune the plants.");
}
else if (
future_plants >=max_plant * 0.5) &&
future_plants <max_plant * 0.8
{
    console/log("Action: Plant more plants.");

}
}

//expected out come 
PlantGrowth(1); 40 plants
PlantGrowth(2); 80 plants
PlantGrowth(3) - 160 plants