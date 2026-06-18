//scope chain
let a=10 //global scope
 
     function outerDisplay(){
        let b=20; //outer scope
       // innerDisplay();
       function  innerDisplay(){
            let c=30; //inner scope
            console.log("inner scope variable" +c)
            console.log("outer scope variable" +b)
            console.log("global scope variable" +a)
        }
        innerDisplay();
    }
outerDisplay()

//object
//let scopechain= new ScopeChainDemo();
//scopechain.innerDisplay()