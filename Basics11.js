//Encapsulation
class Marks{
    #studentmark=10; //private variable-cannot access in other classes
    display() {     // function
console.log("the student marks is :" + this.#studentmark)
    }
}
class Shivprasad extends Marks{
    display(){
        console.log("student mark " + #studentmark)
    }
}
let m=new Marks(); // object
console.log(m.display())

let s= new Shivprasad();
console.log(s.display())
