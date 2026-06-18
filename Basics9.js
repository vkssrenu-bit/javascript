//Polymorphism
class Vehicle{
    numberOfWheels() {
        console.log("cannot be defined")
    }    // declaring a function/method
    
}
class Car extends Vehicle {
    numberOfWheels() {
        console.log("car has  4 wheels")
    }
}
 //create obj of vehicle class
 let v= new Vehicle()
 v.numberOfWheels()
 let c= new Car()
 c.numberOfWheels() //same method in 2 different classes