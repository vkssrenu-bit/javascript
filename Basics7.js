
module.exports =class Person{ //export 
    constructor(firstname,lastname){
        this.firstname= firstname
        this.lastname=lastname
    
    }
    fullname(){
        console.log(this.firstname+this.lastname)
    }
    age= 25
    get location(){
        return 'canada'
    }
}

/*let person= new Person ()//calling the object //default constructor
console.log(person.age)
console.log(person.location)

//create another obj
let person1= new Person("tim", "joseph")
console.log(person1.fullname())
let person2= new Person("chris","james")
console.log(person2.fullname())

*/