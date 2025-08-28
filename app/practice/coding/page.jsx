// // // // "use client";

// // // // import { useState } from "react";

// // // // export default function CodingPage() {
// // // //   const [selectedQuestion, setSelectedQuestion] = useState(null);

// // // //   const codingQuestions = [
// // // //     {
// // // //       id: 1,
// // // //       title: "Two Sum Problem",
// // // //       description: "Find two numbers in an array that add up to a target.",
// // // //     },
// // // //     {
// // // //       id: 2,
// // // //       title: "Reverse a String",
// // // //       description: "Write a function to reverse a string.",
// // // //     },
// // // //     {
// // // //       id: 3,
// // // //       title: "Fibonacci Sequence",
// // // //       description: "Generate the first N numbers in the Fibonacci sequence.",
// // // //     },
// // // //   ];

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-10 text-white">
// // // //       <h1 className="text-4xl font-bold text-center mb-8">
// // // //         Coding <span className="text-cyan-400">Questions</span>
// // // //       </h1>

// // // //       {/* Questions list */}
// // // //       {!selectedQuestion ? (
// // // //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //           {codingQuestions.map((q) => (
// // // //             <div
// // // //               key={q.id}
// // // //               className="bg-white/10 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/40 hover:border-cyan-400 transition cursor-pointer"
// // // //               onClick={() => setSelectedQuestion(q)}
// // // //             >
// // // //               <h2 className="text-xl font-semibold mb-2">{q.title}</h2>
// // // //               <p className="text-gray-300 text-sm">{q.description}</p>
// // // //             </div>
// // // //           ))}
// // // //         </div>
// // // //       ) : (
// // // //         /* Single question view */
// // // //         <div className="max-w-3xl mx-auto bg-white/10 border border-gray-700 rounded-xl p-8 shadow-lg">
// // // //           <h2 className="text-2xl font-bold mb-4">{selectedQuestion.title}</h2>
// // // //           <p className="text-gray-300 mb-6">{selectedQuestion.description}</p>

// // // //           <textarea
// // // //             rows={10}
// // // //             placeholder="Write your solution here..."
// // // //             className="w-full p-4 rounded-md bg-black text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
// // // //           ></textarea>

// // // //           <div className="flex justify-between mt-6">
// // // //             <button
// // // //               onClick={() => setSelectedQuestion(null)}
// // // //               className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg shadow-md"
// // // //             >
// // // //               ← Back
// // // //             </button>
// // // //             <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg shadow-md">
// // // //               Run Code
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // "use client";

// // // import { useState } from "react";

// // // export default function CodingPage() {
// // //   const [selectedQuestion, setSelectedQuestion] = useState(null);
// // //   const [language, setLanguage] = useState("javascript");
// // //   const [code, setCode] = useState("// Write your code here...");
// // //   const [solvedQuestions, setSolvedQuestions] = useState([]);
// // //   const [filter, setFilter] = useState("all");

// // //   const codingQuestions = [
// // //     {
// // //       id: 1,
// // //       title: "Two Sum Problem",
// // //       description: "Find two numbers in an array that add up to a target value.",
// // //       type: "easy",
// // //       testcases: [
// // //         { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
// // //         { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
// // //       ],
// // //     },
// // //     {
// // //       id: 2,
// // //       title: "Reverse a String",
// // //       description: "Write a function to reverse a given string.",
// // //       type: "easy",
// // //       testcases: [
// // //         { input: '"hello"', output: '"olleh"' },
// // //         { input: '"OpenAI"', output: '"IAnepO"' },
// // //       ],
// // //     },
// // //     {
// // //       id: 3,
// // //       title: "Fibonacci Sequence",
// // //       description: "Generate the first N numbers in the Fibonacci sequence.",
// // //       type: "medium",
// // //       testcases: [
// // //         { input: "n = 5", output: "[0,1,1,2,3]" },
// // //         { input: "n = 7", output: "[0,1,1,2,3,5,8]" },
// // //       ],
// // //     },
// // //     {
// // //       id: 4,
// // //       title: "Longest Palindromic Substring",
// // //       description: "Find the longest palindromic substring in a given string.",
// // //       type: "hard",
// // //       testcases: [
// // //         { input: '"babad"', output: '"bab" or "aba"' },
// // //         { input: '"cbbd"', output: '"bb"' },
// // //       ],
// // //     },
// // //   ];

// // //   // Apply filter
// // //   const filteredQuestions =
// // //     filter === "all"
// // //       ? codingQuestions
// // //       : codingQuestions.filter((q) => q.type === filter);

// // //   // Handle submit → mark solved and go back
// // //   const handleSubmit = (id) => {
// // //     if (!solvedQuestions.includes(id)) {
// // //       setSolvedQuestions([...solvedQuestions, id]);
// // //     }
// // //     setSelectedQuestion(null);
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 p-10 text-gray-800">
// // //       <div className="flex justify-between items-center mb-8">
// // //         <h1 className="text-4xl font-bold">
// // //           Coding <span className="text-cyan-600">Questions</span>
// // //         </h1>

// // //         {/* Right side header: filter (list view) / submit (detail view) */}
// // //         {!selectedQuestion ? (
// // //           <select
// // //             value={filter}
// // //             onChange={(e) => setFilter(e.target.value)}
// // //             className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
// // //           >
// // //             <option value="all">All</option>
// // //             <option value="easy">Easy</option>
// // //             <option value="medium">Medium</option>
// // //             <option value="hard">Hard</option>
// // //           </select>
// // //         ) : (
// // //           <button
// // //             onClick={() => handleSubmit(selectedQuestion.id)}
// // //             className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md"
// // //           >
// // //             Submit
// // //           </button>
// // //         )}
// // //       </div>

// // //       {/* Questions List */}
// // //       {!selectedQuestion ? (
// // //         <div className="max-w-3xl mx-auto space-y-4">
// // //           {filteredQuestions.map((q) => (
// // //             <div
// // //               key={q.id}
// // //               className="flex justify-between items-center bg-white border border-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition"
// // //             >
// // //               <h2
// // //                 className="text-lg font-semibold text-gray-900 cursor-pointer"
// // //                 onClick={() => setSelectedQuestion(q)}
// // //               >
// // //                 {q.title}
// // //               </h2>
// // //               <button
// // //                 className={`px-4 py-1 rounded-lg text-white shadow-md ${
// // //                   solvedQuestions.includes(q.id)
// // //                     ? "bg-green-500 hover:bg-green-600"
// // //                     : "bg-red-500 hover:bg-red-600"
// // //                 }`}
// // //               >
// // //                 {solvedQuestions.includes(q.id) ? "Solved" : "Solve"}
// // //               </button>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       ) : (
// // //         /* Single Question View (Split Layout) */
// // //         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// // //           {/* Left side → Question Details */}
// // //           <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
// // //             <h2 className="text-2xl font-bold mb-4 text-gray-900">
// // //               {selectedQuestion.title}
// // //             </h2>
// // //             <p className="text-gray-700 mb-6">{selectedQuestion.description}</p>

// // //             <h3 className="text-lg font-semibold text-cyan-600 mb-2">
// // //               Test Cases:
// // //             </h3>
// // //             <ul className="space-y-3">
// // //               {selectedQuestion.testcases.map((tc, i) => (
// // //                 <li
// // //                   key={i}
// // //                   className="bg-gray-50 p-3 rounded-lg border border-gray-200"
// // //                 >
// // //                   <p>
// // //                     <span className="font-semibold">Input:</span> {tc.input}
// // //                   </p>
// // //                   <p>
// // //                     <span className="font-semibold">Output:</span> {tc.output}
// // //                   </p>
// // //                 </li>
// // //               ))}
// // //             </ul>
// // //           </div>

// // //           {/* Right side → Compiler */}
// // //           <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md flex flex-col">
// // //             {/* Language Selector */}
// // //             <div className="flex justify-between items-center mb-4">
// // //               <label className="text-gray-700 font-medium">
// // //                 Select Language:
// // //               </label>
// // //               <select
// // //                 value={language}
// // //                 onChange={(e) => setLanguage(e.target.value)}
// // //                 className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
// // //               >
// // //                 <option value="javascript">JavaScript</option>
// // //                 <option value="python">Python</option>
// // //                 <option value="java">Java</option>
// // //                 <option value="cpp">C++</option>
// // //               </select>
// // //             </div>

// // //             {/* Code Editor */}
// // //             <textarea
// // //               rows={15}
// // //               value={code}
// // //               onChange={(e) => setCode(e.target.value)}
// // //               className="flex-grow w-full p-4 rounded-md bg-gray-50 text-gray-900 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 font-mono text-sm"
// // //             ></textarea>

// // //             {/* Action Buttons */}
// // //             <div className="flex justify-end gap-4 mt-4">
// // //               <button className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg shadow-md">
// // //                 Compile
// // //               </button>
// // //               <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md">
// // //                 Run
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }




// "use client";

// import { useState } from "react";
// import CodeEditor from "../../components/CodeEditor"; // ✅ import your editor

// export default function CodingPage() {
//   const [selectedQuestion, setSelectedQuestion] = useState(null);
//   const [language, setLanguage] = useState("javascript");
//   const [solvedQuestions, setSolvedQuestions] = useState([]);
//   const [filter, setFilter] = useState("all");

//   const codingQuestions = [
//     {
//       id: 1,
//       title: "Two Sum Problem",
//       description: "Find two numbers in an array that add up to a target value.",
//       type: "easy",
//       starterCode: `function twoSum(nums, target) {
//   // Write your code here
// }`,
//       testcases: [
//         { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
//         { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
//       ],
//     },
//     // ... other questions
//   ];

//   const filteredQuestions =
//     filter === "all"
//       ? codingQuestions
//       : codingQuestions.filter((q) => q.type === filter);

//   const handleSubmit = (id) => {
//     if (!solvedQuestions.includes(id)) {
//       setSolvedQuestions([...solvedQuestions, id]);
//     }
//     setSelectedQuestion(null);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 p-10 text-gray-800">
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-4xl font-bold">
//           Coding <span className="text-cyan-600">Questions</span>
//         </h1>

//         {!selectedQuestion ? (
//           <select
//             value={filter}
//             onChange={(e) => setFilter(e.target.value)}
//             className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
//           >
//             <option value="all">All</option>
//             <option value="easy">Easy</option>
//             <option value="medium">Medium</option>
//             <option value="hard">Hard</option>
//           </select>
//         ) : (
//           <button
//             onClick={() => handleSubmit(selectedQuestion.id)}
//             className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md"
//           >
//             Submit
//           </button>
//         )}
//       </div>

//       {!selectedQuestion ? (
//         <div className="max-w-3xl mx-auto space-y-4">
//           {filteredQuestions.map((q) => (
//             <div
//               key={q.id}
//               className="flex justify-between items-center bg-white border border-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition"
//             >
//               <h2
//                 className="text-lg font-semibold text-gray-900 cursor-pointer"
//                 onClick={() => setSelectedQuestion(q)}
//               >
//                 {q.title}
//               </h2>
//               <button
//                 className={`px-4 py-1 rounded-lg text-white shadow-md ${
//                   solvedQuestions.includes(q.id)
//                     ? "bg-green-500 hover:bg-green-600"
//                     : "bg-red-500 hover:bg-red-600"
//                 }`}
//               >
//                 {solvedQuestions.includes(q.id) ? "Solved" : "Solve"}
//               </button>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Left side → Question Details */}
//           <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
//             <h2 className="text-2xl font-bold mb-4 text-gray-900">
//               {selectedQuestion.title}
//             </h2>
//             <p className="text-gray-700 mb-6">{selectedQuestion.description}</p>

//             <h3 className="text-lg font-semibold text-cyan-600 mb-2">
//               Test Cases:
//             </h3>
//             <ul className="space-y-3">
//               {selectedQuestion.testcases.map((tc, i) => (
//                 <li
//                   key={i}
//                   className="bg-gray-50 p-3 rounded-lg border border-gray-200"
//                 >
//                   <p>
//                     <span className="font-semibold">Input:</span> {tc.input}
//                   </p>
//                   <p>
//                     <span className="font-semibold">Output:</span> {tc.output}
//                   </p>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Right side → Monaco Code Editor */}
//           <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md flex flex-col">
//             <div className="flex justify-between items-center mb-4">
//               <label className="text-gray-700 font-medium">Select Language:</label>
//               <select
//                 value={language}
//                 onChange={(e) => setLanguage(e.target.value)}
//                 className="bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
//               >
//                 <option value="javascript">JavaScript</option>
//                 <option value="python">Python</option>
//                 <option value="java">Java</option>
//                 <option value="c">C</option>
//               </select>
//             </div>

//             {/* ✅ Drop in CodeEditor instead of textarea */}
//             <CodeEditor
//               language={language}
//               starterCode={selectedQuestion.starterCode || ""}
//             />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Link from "next/link";
import CheckAuth from "../../../lib/CheckAuth";

export default function CodingQuestionsPage() {
  const difficulties = ["easy", "medium", "hard"];
  const [difficulty, setDifficulty] = useState("all");
  const [questions, setQuestions] = useState([]);


  useEffect(() => {
    async function fetchQuestions() {
      let q = collection(db, "questions");

      if (difficulty !== "all") {
        q = query(
          collection(db, "questions"),
          where("category", "==", difficulty.charAt(0).toUpperCase() + difficulty.slice(1))
        );
      }

      const snap = await getDocs(q);
      setQuestions(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }

    fetchQuestions();
  }, [difficulty]);

  return (
   <CheckAuth>
      <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 p-10 text-gray-800">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Coding <span className="text-cyan-600">Questions</span>
          </h1>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <option value="all">All</option>
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {questions.length === 0 ? (
          <p className="text-gray-600">No questions available.</p>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {questions.map((q) => (
              <div
                key={q.id}
                className="flex justify-between items-center bg-white border border-gray-200 p-4 rounded-lg shadow-md hover:shadow-lg transition"
              >
                <h2 className="text-lg font-semibold text-gray-900">
                  {q.title}
                </h2>
                <Link href={`/practice/coding/${q.id}`}>
                  <button className="px-4 py-1 rounded-lg text-white shadow-md bg-cyan-600 hover:bg-cyan-700">
                    Solve
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
  </CheckAuth>
  );
}
