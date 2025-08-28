

// "use client";

// import { useParams } from "next/navigation";
// import { useState, useEffect, useRef } from "react";

// export default function PracticeMCQ() {
//   const { id } = useParams();

//   const mcqData = {
//     java: [
//       {
//         q: "Which keyword is used to inherit a class in Java?",
//         options: ["this", "super", "extends", "import"],
//         answer: "extends",
//       },
//       {
//         q: "Which of these is not a Java feature?",
//         options: ["Object-oriented", "Use of pointers", "Portable", "Robust"],
//         answer: "Use of pointers",
//       },
//     ],
//     crt: [
//       {
//         q: "What is the average of first 10 natural numbers?",
//         options: ["4", "5", "5.5", "6"],
//         answer: "5.5",
//       },
//     ],
//     c: [
//       {
//         q: "Which header file is required for printf() and scanf()?",
//         options: ["conio.h", "stdlib.h", "stdio.h", "math.h"],
//         answer: "stdio.h",
//       },
//     ],
//     python: [
//       {
//         q: "Which keyword is used to define a function in Python?",
//         options: ["function", "define", "def", "fun"],
//         answer: "def",
//       },
//     ],
//     react: [
//       {
//         q: "Which hook is used for state management in React?",
//         options: ["useData", "useState", "useEffect", "useReducer"],
//         answer: "useState",
//       },
//     ],
//   };

//   const questions = mcqData[id] || [];

//   const [selected, setSelected] = useState({});
//   const [showResult, setShowResult] = useState(false);
//   const [userEmail, setUserEmail] = useState("");
//   const [time, setTime] = useState(0);
//   const timerRef = useRef(null);

//   useEffect(() => {
//     setUserEmail("student@example.com"); // simulate login email

//     // Start timer
//     timerRef.current = setInterval(() => {
//       setTime((t) => t + 1);
//     }, 1000);

//     return () => clearInterval(timerRef.current);
//   }, []);

//   const handleSubmit = () => {
//     setShowResult(true);
//     clearInterval(timerRef.current);
//   };

//   const formatTime = (seconds) => {
//     const m = Math.floor(seconds / 60);
//     const s = seconds % 60;
//     return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
//   };

//   const score = Object.keys(selected).filter(
//     (i) => selected[i] === questions[i].answer
//   ).length;

//   return (
//     <div className="min-h-screen bg-gray-100 text-gray-800 p-8">
//       {/* Top bar */}
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold capitalize">{id} MCQs</h1>
//         <div className="flex items-center gap-4">
//           {userEmail && (
//             <span className="text-sm bg-gray-200 px-3 py-1 rounded-lg border border-gray-300">
//               {userEmail}
//             </span>
//           )}
//           <span className="text-sm font-medium bg-blue-100 text-blue-800 px-3 py-1 rounded-lg border border-blue-200">
//             ⏱ {formatTime(time)}
//           </span>
//         </div>
//       </div>

//       {/* MCQs */}
//       <div className="max-w-3xl mx-auto space-y-6">
//         {questions.map((q, index) => (
//           <div
//             key={index}
//             className={`p-6 rounded-xl shadow border ${
//               showResult
//                 ? "bg-gray-50 border-gray-300"
//                 : "bg-white border-gray-300"
//             }`}
//           >
//             <h2 className="text-lg font-medium mb-4">
//               {index + 1}. {q.q}
//             </h2>

//             <div className="space-y-2">
//               {q.options.map((option, idx) => {
//                 const isCorrect = option === q.answer;
//                 const isSelected = selected[index] === option;

//                 let bgClass = "bg-gray-100 border-gray-300 hover:bg-gray-200"; // default

//                 if (showResult) {
//                   if (isCorrect) bgClass = "bg-green-200 border-green-400"; // correct
//                   if (!isCorrect && isSelected) bgClass = "bg-red-200 border-red-400"; // wrong
//                 } else if (isSelected) {
//                   bgClass = "bg-blue-200 border-blue-400"; // selected before submission
//                 }

//                 return (
//                   <label
//                     key={idx}
//                     className={`block px-4 py-2 rounded-lg cursor-pointer border ${bgClass}`}
//                   >
//                     <input
//                       type="radio"
//                       name={`q${index}`}
//                       value={option}
//                       checked={isSelected}
//                       onChange={() =>
//                         !showResult &&
//                         setSelected({ ...selected, [index]: option })
//                       }
//                       className="hidden"
//                     />
//                     {option}
//                   </label>
//                 );
//               })}
//             </div>
//           </div>
//         ))}

//         {/* Submit */}
//         {questions.length > 0 && !showResult && (
//           <div className="text-center mt-4">
//             <button
//               onClick={handleSubmit}
//               className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-md"
//             >
//               Submit
//             </button>
//           </div>
//         )}

//         {/* Result message */}
//         {showResult && (
//           <div className="mt-6 p-4 bg-blue-100 text-blue-900 rounded-lg shadow-md text-center">
//             <p className="text-xl font-semibold">🎉 Test Submitted Successfully!</p>
//             <p className="mt-2">
//               Score: <span className="font-bold">{score}</span> / {questions.length}
//             </p>
//             <p className="mt-1">Time Taken: {formatTime(time)}</p>
//           </div>
//         )}

//         {questions.length === 0 && (
//           <p className="text-gray-500 text-center">No questions available for this subject.</p>
//         )}
//       </div>
//     </div>
//   );
// }



"use client";

import { useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { db } from "/lib/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import CheckAuth from "../../../lib/CheckAuth";

export default function PracticeMCQ() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [selected, setSelected] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  // Fetch MCQs from Firestore
  useEffect(() => {
    async function fetchMCQs() {
      const q = query(collection(db, "mcqs"), where("category", "==", id));
      const snap = await getDocs(q);
      setQuestions(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }
    fetchMCQs();
  }, [id]);

  // Start timer
  useEffect(() => {
    timerRef.current = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleSubmit = () => {
    setShowResult(true);
    clearInterval(timerRef.current);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const score = Object.keys(selected).filter(
    (i) => selected[i] === questions[i]?.answer
  ).length;

  return (
    <CheckAuth>
    <div className="min-h-screen bg-gray-100 text-gray-800 p-8">
      {/* Top bar */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold capitalize">{id} MCQs</h1>
        <div className="text-sm font-medium bg-blue-100 text-blue-800 px-3 py-1 rounded-lg border border-blue-200">
          ⏱ {formatTime(time)}
        </div>
      </div>

      {/* Questions */}
      <div className="max-w-3xl mx-auto space-y-6">
        {questions.map((q, index) => (
          <div
            key={q.id}
            className={`p-6 rounded-xl shadow border ${
              showResult ? "bg-gray-50 border-gray-300" : "bg-white border-gray-300"
            }`}
          >
            <h2 className="text-lg font-medium mb-4">
              {index + 1}. {q.question}
            </h2>

            <div className="space-y-2">
              {q.options.map((option, idx) => {
                const isCorrect = option === q.answer;
                const isSelected = selected[index] === option;

                let bgClass = "bg-gray-100 border-gray-300 hover:bg-gray-200";

                if (showResult) {
                  if (isCorrect) bgClass = "bg-green-200 border-green-400";
                  if (!isCorrect && isSelected) bgClass = "bg-red-200 border-red-400";
                } else if (isSelected) {
                  bgClass = "bg-blue-200 border-blue-400";
                }

                return (
                  <label
                    key={idx}
                    className={`block px-4 py-2 rounded-lg cursor-pointer border ${bgClass}`}
                  >
                    <input
                      type="radio"
                      name={`q${index}`}
                      value={option}
                      checked={isSelected}
                      onChange={() =>
                        !showResult &&
                        setSelected({ ...selected, [index]: option })
                      }
                      className="hidden"
                    />
                    {option}
                  </label>
                );
              })}
            </div>
          </div>
        ))}

        {/* Submit button */}
        {questions.length > 0 && !showResult && (
          <div className="text-center mt-4">
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-md"
            >
              Submit
            </button>
          </div>
        )}

        {/* Result */}
        {showResult && (
          <div className="mt-6 p-4 bg-blue-100 text-blue-900 rounded-lg shadow-md text-center">
            <p className="text-xl font-semibold">🎉 Test Submitted Successfully!</p>
            <p className="mt-2">
              Score: <span className="font-bold">{score}</span> / {questions.length}
            </p>
            <p className="mt-1">Time Taken: {formatTime(time)}</p>
          </div>
        )}

        {questions.length === 0 && (
          <p className="text-gray-500 text-center">
            No questions available for this subject.
          </p>
        )}
      </div>
    </div>
    </CheckAuth>
  );
}
