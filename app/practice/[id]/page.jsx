// "use client";

// import { useParams } from "next/navigation";
// import { useState } from "react";

// export default function PracticeMCQ() {
//   const { id } = useParams();

//   // Example MCQ data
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

//   const score = Object.keys(selected).filter(
//     (i) => selected[i] === questions[i].answer
//   ).length;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-10">
//       <h1 className="text-3xl font-bold text-center mb-10 capitalize">
//         {id} MCQs
//       </h1>

//       <div className="max-w-2xl mx-auto space-y-8">
//         {questions.map((q, index) => (
//           <div
//             key={index}
//             className="p-6 bg-gray-800 rounded-xl shadow-md border border-gray-700"
//           >
//             <h2 className="text-lg font-medium mb-4">
//               {index + 1}. {q.q}
//             </h2>
//             <div className="space-y-2">
//               {q.options.map((option, idx) => (
//                 <label
//                   key={idx}
//                   className={`block px-4 py-2 rounded-lg cursor-pointer border ${
//                     selected[index] === option
//                       ? "bg-cyan-600 border-cyan-400"
//                       : "bg-gray-700 border-gray-600 hover:bg-gray-600"
//                   }`}
//                 >
//                   <input
//                     type="radio"
//                     name={`q${index}`}
//                     value={option}
//                     checked={selected[index] === option}
//                     onChange={() =>
//                       setSelected({ ...selected, [index]: option })
//                     }
//                     className="hidden"
//                   />
//                   {option}
//                 </label>
//               ))}
//             </div>
//           </div>
//         ))}

//         {questions.length > 0 && (
//           <div className="text-center">
//             {!showResult ? (
//               <button
//                 onClick={() => setShowResult(true)}
//                 className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium shadow-md"
//               >
//                 Submit
//               </button>
//             ) : (
//               <p className="text-xl font-semibold text-cyan-400">
//                 Your Score: {score} / {questions.length}
//               </p>
//             )}
//           </div>
//         )}

//         {questions.length === 0 && (
//           <p className="text-gray-400 text-center">No questions available.</p>
//         )}
//       </div>
//     </div>
//   );
// }



// "use client";

// import { useParams } from "next/navigation";
// import { useState } from "react";

// export default function PracticeMCQ() {
//   const { id } = useParams();

//   // ⚡ Example: replace with auth user email (from session or DB)
//   const userEmail = "student@example.com";

//   // Example MCQ data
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
//   const [saved, setSaved] = useState({}); // track saved questions
//   const [showResult, setShowResult] = useState(false);

//   const score = Object.keys(selected).filter(
//     (i) => selected[i] === questions[i].answer
//   ).length;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-10">
//       {/* Top Header */}
//       <div className="flex justify-between items-center mb-10">
//         <h1 className="text-3xl font-bold capitalize">{id} MCQs</h1>
//         <p className="text-gray-300 text-sm">Logged in as: {userEmail}</p>
//       </div>

//       <div className="max-w-2xl mx-auto space-y-8">
//         {questions.map((q, index) => (
//           <div
//             key={index}
//             className="p-6 bg-gray-800 rounded-xl shadow-md border border-gray-700"
//           >
//             {/* Question header with Save button */}
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-lg font-medium">
//                 {index + 1}. {q.q}
//               </h2>
//               <button
//                 onClick={() =>
//                   setSaved({ ...saved, [index]: !saved[index] })
//                 }
//                 className={`px-3 py-1 text-sm rounded-lg ${
//                   saved[index]
//                     ? "bg-yellow-500 text-black"
//                     : "bg-gray-600 hover:bg-gray-500"
//                 }`}
//               >
//                 {saved[index] ? "Saved ✓" : "Save"}
//               </button>
//             </div>

//             {/* Options */}
//             <div className="space-y-2">
//               {q.options.map((option, idx) => (
//                 <label
//                   key={idx}
//                   className={`block px-4 py-2 rounded-lg cursor-pointer border ${
//                     selected[index] === option
//                       ? "bg-cyan-600 border-cyan-400"
//                       : "bg-gray-700 border-gray-600 hover:bg-gray-600"
//                   }`}
//                 >
//                   <input
//                     type="radio"
//                     name={`q${index}`}
//                     value={option}
//                     checked={selected[index] === option}
//                     onChange={() =>
//                       setSelected({ ...selected, [index]: option })
//                     }
//                     className="hidden"
//                   />
//                   {option}
//                 </label>
//               ))}
//             </div>
//           </div>
//         ))}

//         {/* Submit / Result */}
//         {questions.length > 0 && (
//           <div className="text-center">
//             {!showResult ? (
//               <button
//                 onClick={() => setShowResult(true)}
//                 className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium shadow-md"
//               >
//                 Submit
//               </button>
//             ) : (
//               <div className="space-y-3">
//                 <p className="text-xl font-semibold text-cyan-400">
//                   ✅ Test Submitted Successfully!
//                 </p>
//                 <p className="text-lg">
//                   Your Score: <span className="font-bold">{score}</span> /{" "}
//                   {questions.length}
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {questions.length === 0 && (
//           <p className="text-gray-400 text-center">No questions available.</p>
//         )}
//       </div>
//     </div>
//   );
// }



"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function PracticeMCQ() {
  const { id } = useParams();

  // Example MCQ data
  const mcqData = {
    java: [
      {
        q: "Which keyword is used to inherit a class in Java?",
        options: ["this", "super", "extends", "import"],
        answer: "extends",
      },
      {
        q: "Which of these is not a Java feature?",
        options: ["Object-oriented", "Use of pointers", "Portable", "Robust"],
        answer: "Use of pointers",
      },
    ],
    crt: [
      {
        q: "What is the average of first 10 natural numbers?",
        options: ["4", "5", "5.5", "6"],
        answer: "5.5",
      },
    ],
    c: [
      {
        q: "Which header file is required for printf() and scanf()?",
        options: ["conio.h", "stdlib.h", "stdio.h", "math.h"],
        answer: "stdio.h",
      },
    ],
    python: [
      {
        q: "Which keyword is used to define a function in Python?",
        options: ["function", "define", "def", "fun"],
        answer: "def",
      },
    ],
    react: [
      {
        q: "Which hook is used for state management in React?",
        options: ["useData", "useState", "useEffect", "useReducer"],
        answer: "useState",
      },
    ],
  };

  const questions = mcqData[id] || [];

  const [selected, setSelected] = useState({});
  const [saved, setSaved] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  // simulate login email (replace with auth context later)
  useEffect(() => {
    setUserEmail("student@example.com");
  }, []);

  const score = Object.keys(selected).filter(
    (i) => selected[i] === questions[i].answer
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-black to-gray-900 text-white p-10">
      {/* Top bar with email */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold capitalize">{id} MCQs</h1>
        {userEmail && (
          <span className="text-sm bg-gray-800 px-3 py-1 rounded-lg border border-gray-700">
            {userEmail}
          </span>
        )}
      </div>

      {/* MCQs */}
      <div className="max-w-2xl mx-auto space-y-8">
        {questions.map((q, index) => (
          <div
            key={index}
            className="p-6 bg-gray-800 rounded-xl shadow-md border border-gray-700"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium">
                {index + 1}. {q.q}
              </h2>
              <button
                onClick={() =>
                  setSaved({ ...saved, [index]: selected[index] || null })
                }
                className="px-3 py-1 text-sm rounded-lg bg-gray-600 hover:bg-gray-500"
              >
                Save
              </button>
            </div>

            <div className="space-y-2">
              {q.options.map((option, idx) => (
                <label
                  key={idx}
                  className={`block px-4 py-2 rounded-lg cursor-pointer border ${
                    selected[index] === option
                      ? "bg-indigo-600 border-indigo-400"
                      : "bg-gray-700 border-gray-600 hover:bg-gray-600"
                  }`}
                >
                  <input
                    type="radio"
                    name={`q${index}`}
                    value={option}
                    checked={selected[index] === option}
                    onChange={() =>
                      setSelected({ ...selected, [index]: option })
                    }
                    className="hidden"
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* Submit */}
        {questions.length > 0 && (
          <div className="text-center">
            {!showResult ? (
              <button
                onClick={() => setShowResult(true)}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium shadow-md"
              >
                Submit
              </button>
            ) : (
              <div className="mt-6 p-4 bg-green-900 text-green-300 rounded-lg shadow-md">
                <p className="text-xl font-semibold">
                  🎉 Test Submitted Successfully!
                </p>
                <p className="mt-2">
                  Your Score: <span className="font-bold">{score}</span> /{" "}
                  {questions.length}
                </p>
              </div>
            )}
          </div>
        )}

        {questions.length === 0 && (
          <p className="text-gray-400 text-center">
            No questions available for this subject.
          </p>
        )}
      </div>
    </div>
  );
}




// "use client";

// import { useParams } from "next/navigation";
// import { useState, useEffect } from "react";

// export default function PracticeMCQ() {
//   const { id } = useParams();

//   // Example MCQ data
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
//   const [saved, setSaved] = useState({});
//   const [showResult, setShowResult] = useState(false);
//   const [userEmail, setUserEmail] = useState("");

//   // simulate login email (replace with real auth later)
//   useEffect(() => {
//     setUserEmail("student@example.com");
//   }, []);

//   const score = Object.keys(selected).filter(
//     (i) => selected[i] === questions[i].answer
//   ).length;

//   return (
//     <div
//       className={`min-h-screen text-white p-10 transition-colors duration-500 ${
//         showResult
//           ? "bg-gradient-to-br from-orange-900 via-amber-900 to-yellow-900"
//           : "bg-gradient-to-br from-gray-900 via-black to-gray-800"
//       }`}
//     >
//       {/* Top bar with email */}
//       <div className="flex justify-between items-center mb-10">
//         <h1 className="text-3xl font-bold capitalize">{id} MCQs</h1>
//         {userEmail && (
//           <span className="text-sm bg-gray-800 px-3 py-1 rounded-lg border border-gray-700">
//             {userEmail}
//           </span>
//         )}
//       </div>

//       {/* MCQs */}
//       <div className="max-w-2xl mx-auto space-y-8">
//         {questions.map((q, index) => (
//           <div
//             key={index}
//             className="p-6 bg-gray-800 rounded-xl shadow-md border border-gray-700"
//           >
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-lg font-medium">
//                 {index + 1}. {q.q}
//               </h2>
//               {!showResult && (
//                 <button
//                   onClick={() =>
//                     setSaved({ ...saved, [index]: selected[index] || null })
//                   }
//                   className="px-3 py-1 text-sm rounded-lg bg-gray-600 hover:bg-gray-500"
//                 >
//                   Save
//                 </button>
//               )}
//             </div>

//             <div className="space-y-2">
//               {q.options.map((option, idx) => (
//                 <label
//                   key={idx}
//                   className={`block px-4 py-2 rounded-lg cursor-pointer border ${
//                     selected[index] === option
//                       ? "bg-orange-600 border-orange-400"
//                       : "bg-gray-700 border-gray-600 hover:bg-gray-600"
//                   } ${
//                     showResult ? "opacity-70 cursor-not-allowed" : ""
//                   }`}
//                 >
//                   <input
//                     type="radio"
//                     name={`q${index}`}
//                     value={option}
//                     disabled={showResult}
//                     checked={selected[index] === option}
//                     onChange={() =>
//                       !showResult &&
//                       setSelected({ ...selected, [index]: option })
//                     }
//                     className="hidden"
//                   />
//                   {option}
//                 </label>
//               ))}
//             </div>
//           </div>
//         ))}

//         {/* Submit */}
//         {questions.length > 0 && (
//           <div className="text-center">
//             {!showResult ? (
//               <button
//                 onClick={() => setShowResult(true)}
//                 className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg font-medium shadow-md"
//               >
//                 Submit
//               </button>
//             ) : (
//               <div className="mt-6 p-4 bg-yellow-900 text-yellow-300 rounded-lg shadow-md">
//                 <p className="text-xl font-semibold">
//                   🎉 Test Submitted Successfully!
//                 </p>
//                 <p className="mt-2">
//                   Your Score: <span className="font-bold">{score}</span> /{" "}
//                   {questions.length}
//                 </p>
//               </div>
//             )}
//           </div>
//         )}

//         {questions.length === 0 && (
//           <p className="text-gray-400 text-center">
//             No questions available for this subject.
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// "use client";
// import { useState, useEffect } from "react";
// import { CheckCircle, Clock, User, BookOpen, Trophy, Star } from "lucide-react";

// export default function PracticeMCQ() {
//   // Mock subject ID - in real app this would come from useParams
//   const id = "java";

//   // Example MCQ data with more variety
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
//       {
//         q: "What is the default value of boolean variable in Java?",
//         options: ["true", "false", "null", "0"],
//         answer: "false",
//       },
//       {
//         q: "Which method is called when an object is created in Java?",
//         options: ["constructor", "main", "init", "create"],
//         answer: "constructor",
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
//   const [saved, setSaved] = useState({});
//   const [showResult, setShowResult] = useState(false);
//   const [userEmail, setUserEmail] = useState("");
//   const [timeElapsed, setTimeElapsed] = useState(0);

//   // Mock login email and timer
//   useEffect(() => {
//     setUserEmail("student@example.com");
    
//     const timer = setInterval(() => {
//       setTimeElapsed(prev => prev + 1);
//     }, 1000);

//     return () => clearInterval(timer);
//   }, []);

//   const score = Object.keys(selected).filter(
//     (i) => selected[i] === questions[i].answer
//   ).length;

//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const getScoreColor = (score, total) => {
//     const percentage = (score / total) * 100;
//     if (percentage >= 80) return "text-emerald-600";
//     if (percentage >= 60) return "text-amber-600";
//     return "text-rose-600";
//   };

//   const getScoreMessage = (score, total) => {
//     const percentage = (score / total) * 100;
//     if (percentage >= 80) return "Excellent work! 🌟";
//     if (percentage >= 60) return "Good job! Keep it up! 👍";
//     return "Keep practicing! You'll improve! 💪";
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-violet-50 via-cyan-50 to-rose-50">
//       {/* Animated background elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-32 h-32 bg-violet-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
//         <div className="absolute top-40 right-20 w-40 h-40 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-1000"></div>
//         <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-rose-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse delay-2000"></div>
//       </div>

//       <div className="relative z-10 p-6 md:p-10">
//         {/* Header Section */}
//         <div className="max-w-4xl mx-auto mb-8">
//           <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/40 p-6 md:p-8">
//             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//               <div className="flex items-center gap-4">
//                 <div className="p-3 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl shadow-lg">
//                   <BookOpen className="w-8 h-8 text-white" />
//                 </div>
//                 <div>
//                   <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent capitalize">
//                     {id} MCQs
//                   </h1>
//                   <p className="text-gray-600 mt-1">Practice makes perfect!</p>
//                 </div>
//               </div>
              
//               <div className="flex flex-col sm:flex-row gap-3">
//                 {/* User info */}
//                 <div className="flex items-center gap-2 bg-white/90 px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
//                   <User className="w-4 h-4 text-gray-500" />
//                   <span className="text-sm font-medium text-gray-700">{userEmail}</span>
//                 </div>
                
//                 {/* Timer */}
//                 <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-2 rounded-xl text-white shadow-sm">
//                   <Clock className="w-4 h-4" />
//                   <span className="text-sm font-bold">{formatTime(timeElapsed)}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Progress Bar */}
//         {!showResult && (
//           <div className="max-w-4xl mx-auto mb-6">
//             <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/40">
//               <div className="flex justify-between items-center mb-2">
//                 <span className="text-sm font-medium text-gray-600">Progress</span>
//                 <span className="text-sm font-bold text-gray-700">
//                   {Object.keys(selected).length} / {questions.length}
//                 </span>
//               </div>
//               <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
//                 <div 
//                   className="bg-gradient-to-r from-violet-500 to-purple-600 h-3 rounded-full transition-all duration-500 ease-out shadow-sm"
//                   style={{ width: `${(Object.keys(selected).length / questions.length) * 100}%` }}
//                 ></div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* MCQs Container */}
//         <div className="max-w-4xl mx-auto space-y-6">
//           {questions.map((q, index) => (
//             <div
//               key={index}
//               className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/40 p-6 md:p-8 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
//             >
//               <div className="flex justify-between items-start mb-6">
//                 <div className="flex gap-4">
//                   <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
//                     <span className="text-white font-bold text-sm">{index + 1}</span>
//                   </div>
//                   <h2 className="text-lg md:text-xl font-semibold text-gray-800 leading-relaxed">
//                     {q.q}
//                   </h2>
//                 </div>
                
//                 {!showResult && (
//                   <button
//                     onClick={() =>
//                       setSaved({ ...saved, [index]: selected[index] || null })
//                     }
//                     className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white text-sm font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
//                   >
//                     <CheckCircle className="w-4 h-4" />
//                     Save
//                   </button>
//                 )}
//               </div>

//               <div className="space-y-3 ml-14">
//                 {q.options.map((option, idx) => {
//                   const isSelected = selected[index] === option;
//                   const isCorrect = showResult && option === q.answer;
//                   const isWrong = showResult && isSelected && option !== q.answer;
                  
//                   return (
//                     <label
//                       key={idx}
//                       className={`block px-6 py-4 rounded-2xl cursor-pointer border-2 transition-all duration-200 transform hover:scale-[1.01] ${
//                         isCorrect
//                           ? "border-emerald-400 bg-emerald-50 shadow-lg"
//                           : isWrong
//                           ? "border-rose-400 bg-rose-50 shadow-lg"
//                           : isSelected
//                           ? "border-violet-400 bg-violet-50 shadow-lg"
//                           : "border-gray-200 bg-gray-50/80 hover:bg-white hover:border-gray-300 hover:shadow-md"
//                       } ${showResult ? "cursor-not-allowed" : "hover:scale-[1.01]"}`}
//                     >
//                       <input
//                         type="radio"
//                         name={`q${index}`}
//                         value={option}
//                         disabled={showResult}
//                         checked={isSelected}
//                         onChange={() =>
//                           !showResult &&
//                           setSelected({ ...selected, [index]: option })
//                         }
//                         className="hidden"
//                       />
//                       <div className="flex items-center gap-3">
//                         <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
//                           isCorrect
//                             ? "border-emerald-500 bg-emerald-500"
//                             : isWrong
//                             ? "border-rose-500 bg-rose-500"
//                             : isSelected
//                             ? "border-violet-500 bg-violet-500"
//                             : "border-gray-300"
//                         }`}>
//                           {(isSelected || isCorrect) && (
//                             <div className="w-2 h-2 rounded-full bg-white"></div>
//                           )}
//                         </div>
//                         <span className={`font-medium ${
//                           isCorrect
//                             ? "text-emerald-700"
//                             : isWrong
//                             ? "text-rose-700"
//                             : isSelected
//                             ? "text-violet-700"
//                             : "text-gray-700"
//                         }`}>
//                           {option}
//                         </span>
//                         {isCorrect && (
//                           <CheckCircle className="w-5 h-5 text-emerald-500 ml-auto" />
//                         )}
//                       </div>
//                     </label>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}

//           {/* Submit Button & Results */}
//           {questions.length > 0 && (
//             <div className="text-center pt-4">
//               {!showResult ? (
//                 <button
//                   onClick={() => setShowResult(true)}
//                   disabled={Object.keys(selected).length === 0}
//                   className="px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:cursor-not-allowed disabled:transform-none disabled:hover:shadow-xl"
//                 >
//                   Submit Test
//                 </button>
//               ) : (
//                 <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/40 p-8 max-w-md mx-auto">
//                   <div className="text-center">
//                     <div className="w-20 h-20 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
//                       <Trophy className="w-10 h-10 text-white" />
//                     </div>
                    
//                     <h3 className="text-2xl font-bold text-gray-800 mb-2">
//                       Test Completed! 🎉
//                     </h3>
                    
//                     <p className="text-lg text-gray-600 mb-4">
//                       {getScoreMessage(score, questions.length)}
//                     </p>
                    
//                     <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-4 mb-4">
//                       <div className="flex justify-between items-center">
//                         <span className="text-gray-600 font-medium">Your Score:</span>
//                         <span className={`text-3xl font-bold ${getScoreColor(score, questions.length)}`}>
//                           {score} / {questions.length}
//                         </span>
//                       </div>
//                       <div className="flex justify-between items-center mt-2">
//                         <span className="text-gray-600 font-medium">Time Taken:</span>
//                         <span className="text-lg font-semibold text-gray-700">
//                           {formatTime(timeElapsed)}
//                         </span>
//                       </div>
//                     </div>
                    
//                     <div className="flex justify-center">
//                       {[...Array(5)].map((_, i) => (
//                         <Star
//                           key={i}
//                           className={`w-6 h-6 ${
//                             i < Math.ceil((score / questions.length) * 5)
//                               ? "text-yellow-400 fill-current"
//                               : "text-gray-300"
//                           }`}
//                         />
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {questions.length === 0 && (
//             <div className="text-center py-12">
//               <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/40 p-8 max-w-md mx-auto">
//                 <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
//                 <p className="text-gray-600 text-lg">
//                   No questions available for this subject.
//                 </p>
//                 <p className="text-gray-500 text-sm mt-2">
//                   Please check back later for new content.
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }