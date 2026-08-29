import React from 'react'; 
function App() { 
const name = "rajesh"; 
const course = " AI"; 
const greeting = `Hello, my name is ${name} and I am studying ${course}.`; 
return ( 
<div className="App"> 
<h2>Displaying Text Using String Literals</h2> 
<p>{greeting}</p> 
</div> 
); 
} 
export default App;