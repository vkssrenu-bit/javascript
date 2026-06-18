// this keyword
class Demo{
    constructor(name,age){
        this.name=name; // inside constructor instance variables declared automatically, variable is not declared anywhere
        this.age=age;// this represents class Demo
    }
    display(){  // method
        console.log("name="+this.name)
        console.log("age="+this.age)
    }
}
//object
let d=new Demo("renuka",20);//pass parameters to the constructor
d.display()