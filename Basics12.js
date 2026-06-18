//hoisting
// To print a variable it should be declard at the top of the print statement


class Display{
    displayMarks(){
        let name="Renuka"
         let marks=100
        console.log(name+ "has scored " +marks)
        
    }
}
let display= new Display();
display.displayMarks()
