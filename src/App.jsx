// =====================================================================
//             Counter project - 01
// =====================================================================
// import React, { useState } from "react";
// import './App.css';

// const App = () => {
//   const[count, setcount] = useState(0);
//   const timemanageable = () =>{
//     setTimeout(()=>{
//       setcount((count) => count + 1);
//     }, 30000); 
//   }
//   return(
//     <div className="box">
//       <h1>Counter Project</h1>
//       <div className="display">{count}</div>
//       {/* <button className="increment" onClick={()=>{setcount(count+1)}}>Increment</button> */}
//       <button className="increment" onClick={timemanageable}>Increment</button>
//       <button className="dcrement" onClick={()=>{setcount(count-1)}}>Dcrement</button>
//     </div>
//   )
// }
// export default App;

// =====================================================================
//             Star Rating project - 02
// =====================================================================

import React, { useState } from "react";

const App = () => {

  // User ne kitne stars select kiye hain usko store karega
  const [rating, setRating] = useState();

  // Mouse kis star par hover kar raha hai usko store karega
  const [hover, setHover] = useState(0);

  // Console me selected rating dikhane ke liye
  // console.log(rating);

  // 5 stars ka array create kiya
  // Output: [0, 0, 0, 0, 0]
  let arr = new Array(5).fill(0);

  return (
    <div>

      {/* Heading Section */}
      <div className="head">
        <h1>Star Rating</h1>
        <p>Please Rate Us</p>
      </div>

      {/* Stars Container */}
      <div className="container">

        {
          // Array ke har element par loop chalega
          arr.map((curValue, index) => {

            return (
              <span

                /*
                  Color Logic:

                  1. Agar hover nahi ho raha (hover == 0)
                     aur star ka index rating se chhota hai
                     to star color ho jayega.

                  2. Ya phir agar hover ho raha hai
                     aur star ka index hover se chhota hai
                     to bhi color ho jayega.

                  Example:
                  rating = 3
                  ★ ★ ★ ☆ ☆

                  hover = 4
                  ★ ★ ★ ★ ☆
                */
                className={
                  (hover == 0 && index < rating) || index < hover
                    ? "colored"
                    : "unColor"
                }

                // Star click karne par rating set hogi
                onClick={() => setRating(index + 1)}

                // Mouse star par aate hi hover value update hogi
                onMouseEnter={() => setHover(index + 1)}

                // Mouse hatate hi hover reset ho jayega
                onMouseLeave={() => setHover(0)}

                // React ke liye unique key
                key={index}
              >
                {/* Unicode Star Symbol */}
                &#9733;
              </span>
            );
          })
        }

      </div>
    </div>
  );
};

export default App;