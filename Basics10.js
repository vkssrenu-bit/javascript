//Abstraction
class Vehicle{ //Abstract class
    numberOfWheels(){  //not defined

    }
}
class Bus extends Vehicle{
    numberOfWheels(){
        console.log("Bus has 4 wheels")
    }
}
let v=new Vehicle()
v.numberOfWheels()
let bus= new Bus()
bus.numberOfWheels()
