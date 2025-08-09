// import { useEffect, useState } from 'react';

// function App() {
//   const [advice, setAdvice] = useState("");
//   const [count, setCount] = useState(0);
// async function handleClick() {
//   const res = await fetch("https://api.adviceslip.com/advice");
//   const data = await res.json();
//   // console.log(data.slip.advice);
//   setAdvice(data.slip.advice);
//   setCount(count + 1);
// }
// useEffect(() => {
//   handleClick();
// }, []); // Empty dependency array to run only once on mount

//   return (
//     <>
//       <div>
//         <h1 className="text-3xl font-bold underline">
//           {advice}
//         </h1>
//           <button onClick={handleClick} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//           Adivce me!
//         </button>
//         <Message count={count} />
//       </div>
//     </>
//   )
// }

// export default App
// function Message(props) {
//   return (
//     <>
//       <p className="text-gray-500 mt-4">u have read {props.count} advices</p>
//     </>
//   )
// }
