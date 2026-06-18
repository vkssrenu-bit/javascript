let person= {
    firstname:'Tim', 
    lastname: 'Joe',
    age: 24,
    fullname:function(){
        console.log(this.firstname+this.lastname)
    }
}
console.log(person.lastname)
console.log(person['lastname'])
console.log(person.firstname)
person.firstname="Timdene"
console.log(person.firstname)
person.gender= "male" //can externally new property to the object
console.log(person)
delete person.gender// externally remove the property
console.log(person)
console.log('gender' in person) // now no gender
//print the entire object
for(let key in person){
    console.log(person[key])
}
console.log(person.fullname())
