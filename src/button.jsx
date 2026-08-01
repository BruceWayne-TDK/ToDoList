function Button(){
let count = 0;

const handleClick = (name) => { 
   if(count<3) {
    count++ ;
    console.log(`${name} clicked me ${count} times`);
   }
else { console.log(`${name} stop clicking me please`); }

} 
    return( <button onClick={() => handleClick("Sahil")}> Click Me</button>)
}


export default Button