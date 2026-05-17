import { useState } from "react";
const Bgchanger = () => {
const [color, setColor] = useState("black");
  return (
    <div className="w-full h-screen duration-200" style={{ background: color }}>
      <div
        className="fixed flex flex-wrap justify-center
         bottom-12 inset-x-0 px-2 gap-5"
      >
        <div
          className="flex flex-wrap justify-center 
          shadow-lg bg-white px-3 py-2 rounded-3xl"
        >
          <button
            onClick={() => setColor("red")}
            className="outline-none px-4 py-1 rounded-full text-white"
            style={{ backgroundColor: "red" }}
          >
            Red
          </button>
        </div>
        <div
          className="flex flex-wrap justify-center 
          shadow-lg bg-white px-3 py-2 rounded-3xl"
        >
          <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 rounded-full text-white"
            style={{ backgroundColor: "green" }}
          >
            green
          </button>
        </div>
        <div
          className="flex flex-wrap justify-center 
          shadow-lg bg-white px-3 py-2 rounded-3xl"
        >
          <button
            className="outline-none px-4 py-1 rounded-full text-white"
            style={{ backgroundColor: "blue" }}
            onClick={() => {
              setColor("blue");
            }}
          >
            blue
          </button>
        </div>
        <div
          className="flex flex-wrap justify-center 
          shadow-lg bg-white px-3 py-2 rounded-3xl"
        >
          <button
            className="outline-none px-4 py-1 rounded-full text-white"
            style={{ backgroundColor: "orange" }}
            onClick={() => {
              setColor("orange");
            }}
          >
            orange
          </button>
        </div>
      </div>
    </div>
  );
};
export default Bgchanger;


// import { useState } from "react";

// const Bgchanger = () => {
//   const [color, setColor] = useState("black");

//   const colors = ["red", "green", "blue", "orange"];

//   return (
//     <div
//       className="w-full h-screen duration-200"
//       style={{ backgroundColor: color }}
//     >
//       <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 gap-5">

//         {colors.map((item) => (
//           <button
//             key={item}
//             onClick={() => setColor(item)}
//             className="outline-none px-4 py-1 rounded-full text-white"
//             style={{ backgroundColor: item }}
//           >
//             {item}
//           </button>
//         ))}

//       </div>
//     </div>
//   );
// };

// export default Bgchanger;