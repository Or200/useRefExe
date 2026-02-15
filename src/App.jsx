// import React, { useState } from "react";

// function App() {
//   const [clear, setClear] = useState();
//   return (
//     <div>
//       <input value={clear} id='input' type="text" />
//       <button onClick={() => setClear("")}>Clear Input</button>
//     </div>
//   );
// }

// export default App;

import { useRef } from "react";



function App() {

  const inputRef = useRef("ff");

  function fCange(){
    
  }

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button onClick={fCange()}>click</button>
      <p>{inputRef.current}</p>
    </div>
  );
}

export default App;
