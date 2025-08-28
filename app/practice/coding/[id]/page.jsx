// // "use client";

// // import { useEffect, useState, useMemo } from "react";
// // import { useParams, useRouter } from "next/navigation";
// // import { db } from "@/lib/firebase";
// // import { doc, getDoc, runTransaction } from "firebase/firestore";
// // import CodeEditor from "../../../components/CodeEditor";
// // import Link from "next/link";

// // export default function SolveQuestionPage() {
// //   const { id } = useParams();
// //   const router = useRouter();
// //   const [question, setQuestion] = useState(null);
// //   const [language, setLanguage] = useState("javascript");
// //   const [submitting, setSubmitting] = useState(false);
// //   const [toast, setToast] = useState(null);

// //   const docRef = useMemo(() => (id ? doc(db, "questions", id) : null), [id]);

// //   useEffect(() => {
// //     async function fetchQuestion() {
// //       if (!docRef) return;
// //       const snap = await getDoc(docRef);
// //       if (snap.exists()) {
// //         setQuestion({ id: snap.id, ...snap.data() });
// //       } else {
// //         setQuestion(undefined);
// //       }
// //     }
// //     fetchQuestion();
// //   }, [docRef]);

// //   async function handleSubmit() {
// //     if (!docRef) return;
// //     setSubmitting(true);
// //     try {
// //       // Optimistically increment "solvers" on the question document.
// //       await runTransaction(db, async (tx) => {
// //         const snap = await tx.get(docRef);
// //         if (!snap.exists()) throw new Error("Question not found");
// //         const current = snap.data();
// //         const solvers = (current.solvers || 0) + 1;
// //         tx.update(docRef, { solvers });
// //       });

// //       setToast({ type: "success", msg: "Submitted! Marked as solved." });
// //       // Optional: navigate back to list
// //       // router.push("/practice/coding-questions");
// //     } catch (e) {
// //       console.error(e);
// //       setToast({ type: "error", msg: "Submission failed. Try again." });
// //     } finally {
// //       setSubmitting(false);
// //       setTimeout(() => setToast(null), 2500);
// //     }
// //   }

// //   if (question === undefined) {
// //     return (
// //       <div className="p-10">
// //         <p>Question not found.</p>
// //         <Link href="/practice/coding-questions" className="text-cyan-700 underline">
// //           Back to list
// //         </Link>
// //       </div>
// //     );
// //   }

// //   if (!question) return <div className="p-10">Loading...</div>;

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 p-10 text-gray-800">
// //       <div className="flex items-center justify-between mb-6">
// //         <Link href="/practice/coding-questions">
// //           <button className="bg-gray-500 text-white px-4 py-2 rounded">Back</button>
// //         </Link>

// //         <div className="flex gap-3">
// //           <select
// //             value={language}
// //             onChange={(e) => setLanguage(e.target.value)}
// //             className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
// //           >
// //             <option value="javascript">JavaScript</option>
// //             <option value="python">Python</option>
// //             <option value="java">Java</option>
// //             <option value="c">C</option>
// //           </select>

// //           <button
// //             onClick={handleSubmit}
// //             disabled={submitting}
// //             className={`px-6 py-2 rounded-lg shadow-md text-white ${
// //               submitting ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
// //             }`}
// //           >
// //             {submitting ? "Submitting..." : "Submit"}
// //           </button>
// //         </div>
// //       </div>

// //       {toast && (
// //         <div
// //           className={`mb-4 rounded p-3 text-white ${
// //             toast.type === "success" ? "bg-green-600" : "bg-red-600"
// //           }`}
// //         >
// //           {toast.msg}
// //         </div>
// //       )}

// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //         {/* Left side → Question Details */}
// //         <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
// //           <h2 className="text-2xl font-bold mb-4 text-gray-900">{question.title}</h2>
// //           <p className="text-gray-700 mb-6">{question.description}</p>
// // <h3 className="text-lg font-semibold text-cyan-600 mb-2">Test Cases:</h3>
// // <ul className="space-y-3">
// //   {(question.testCases || [])
// //     .filter((tc) => !tc.hidden) // only show visible cases
// //     .map((tc, i) => (
// //       <li
// //         key={i}
// //         className="bg-gray-50 p-3 rounded-lg border border-gray-200"
// //       >
// //         <p>
// //           <span className="font-semibold">Input:</span> {tc.input}
// //         </p>
// //         <p>
// //           <span className="font-semibold">Output:</span> {tc.output}
// //         </p>
// //       </li>
// //     ))}
// // </ul>

          
// //         </div>

// //         {/* Right side → Monaco Code Editor */}
// //         <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md flex flex-col">
// //           <CodeEditor language={language} starterCode={question.starterCode || ""} />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }



// "use client";

// import { useEffect, useState, useMemo } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { db } from "@/lib/firebase";
// import { doc, getDoc, runTransaction } from "firebase/firestore";
// import CodeEditor from "../../../components/CodeEditor";
// import Link from "next/link";

// export default function SolveQuestionPage() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [question, setQuestion] = useState(null);
//   const [language, setLanguage] = useState("javascript");
//   const [code, setCode] = useState("// Write your code here");
//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [toast, setToast] = useState(null);

//   const docRef = useMemo(() => (id ? doc(db, "questions", id) : null), [id]);

//   // Fetch question
// useEffect(() => {
//   async function fetchQuestion() {
//     if (!docRef) return;
//     const snap = await getDoc(docRef);  // Fetch document from Firestore
//     if (snap.exists()) {
//       setQuestion({ id: snap.id, ...snap.data() });  // Set question state
//       if (snap.data().starterCode) {
//         setCode(snap.data().starterCode);  // Set initial code in editor
//       }
//     } else {
//       setQuestion(undefined);
//     }
//   }
//   fetchQuestion();
// }, [docRef]);

//   // Map languages to Judge0 values
//   const judgeLanguages = {
//     javascript: "javascript",
//     python: "python",
//     java: "java",
//     c: "c",
//   };

//   // Run code against test cases
//   async function runCode(testCases) {
//     if (!testCases || testCases.length === 0) {
//       alert("No test cases found.");
//       return [];
//     }

//     setLoading(true);
//     let allResults = [];

//     for (let tc of testCases) {
//       try {
//         const res = await fetch("/api/compile", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             language: judgeLanguages[language],
//             source: code,
//             stdin: tc.input,
//           }),
//         });

//         const submissionData = await res.json();
//         const actualOutput = (submissionData.stdout || "").trim();
//         const expectedOutput = (tc.output || "").trim();

//         allResults.push({
//           input: tc.input,
//           expected: expectedOutput,
//           actual: actualOutput,
//           status: submissionData.status?.description || "Error",
//           pass: actualOutput.toLowerCase() === expectedOutput.toLowerCase(),
//         });
//       } catch (err) {
//         allResults.push({
//           input: tc.input,
//           expected: tc.output,
//           actual: "Error running code",
//           status: "Error",
//           pass: false,
//         });
//       }
//     }

//     setResults(allResults);
//     setLoading(false);
//     return allResults;
//   }

//   async function handleRun() {
//     if (!question) return;
//     await runCode(question.testCases.filter((tc) => !tc.hidden));
//   }

//   async function handleSubmit() {
//     if (!question || !docRef) return;
//     setSubmitting(true);
//     try {
//       const res = await runCode(question.testCases);
//       if (res.every((r) => r.pass)) {
//         await runTransaction(db, async (tx) => {
//           const snap = await tx.get(docRef);
//           if (!snap.exists()) throw new Error("Question not found");
//           const current = snap.data();
//           const solvers = (current.solvers || 0) + 1;
//           tx.update(docRef, { solvers });
//         });
//         setToast({ type: "success", msg: "✅ All test cases passed! Problem solved." });
//       } else {
//         setToast({ type: "error", msg: "❌ Some test cases failed. Try again!" });
//       }
//     } catch (e) {
//       console.error(e);
//       setToast({ type: "error", msg: "Submission failed. Try again." });
//     } finally {
//       setSubmitting(false);
//       setTimeout(() => setToast(null), 3000);
//     }
//   }

//   // Handle loading states
//   if (question === undefined) {
//     return (
//       <div className="p-10">
//         <p>❌ Question not found.</p>
//         <Link href="/practice/coding-questions" className="text-cyan-700 underline">
//           Back to list
//         </Link>
//       </div>
//     );
//   }

//   if (!question) return <div className="p-10">Loading...</div>;

//   const passedCount = results.filter((r) => r.pass).length;
//   const totalCount = results.length;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 p-10 text-gray-800">
//       {/* Top Bar */}
//       <div className="flex items-center justify-between mb-6">
//         <Link href="/practice/coding-questions">
//           <button className="bg-gray-500 text-white px-4 py-2 rounded">Back</button>
//         </Link>

//         <div className="flex gap-3">
//           <select
//             value={language}
//             onChange={(e) => setLanguage(e.target.value)}
//             className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
//           >
//             <option value="javascript">JavaScript</option>
//             <option value="python">Python</option>
//             <option value="java">Java</option>
//             <option value="c">C</option>
//           </select>

//           <button
//             onClick={handleRun}
//             disabled={loading}
//             className="px-6 py-2 rounded-lg shadow-md text-white bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400"
//           >
//             {loading ? "Running..." : "Run Code"}
//           </button>

//           <button
//             onClick={handleSubmit}
//             disabled={submitting || loading}
//             className="px-6 py-2 rounded-lg shadow-md text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400"
//           >
//             {submitting ? "Submitting..." : "Submit"}
//           </button>
//         </div>
//       </div>

//       {/* Toast */}
//       {toast && (
//         <div
//           className={`mb-4 rounded p-3 text-white ${
//             toast.type === "success" ? "bg-green-600" : "bg-red-600"
//           }`}
//         >
//           {toast.msg}
//         </div>
//       )}

//       {/* Layout */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Left side → Question */}
//         <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
//           <h2 className="text-2xl font-bold mb-4 text-gray-900">{question.title}</h2>
//           <p className="text-gray-700 mb-6">{question.description}</p>

//           <h3 className="text-lg font-semibold text-cyan-600 mb-2">Sample Test Cases:</h3>
//           <ul className="space-y-3">
//             {(question.testCases || [])
//               .filter((tc) => !tc.hidden)
//               .map((tc, i) => (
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
//           </ul>
//         </div>

//         {/* Right side → Code Editor */}
//         <h2 className="text-lg font-semibold mb-2">Code Editor</h2>
//       <textarea
//         value={code}
//         onChange={(e) => setCode(e.target.value)}
//         rows={12}
//         className="w-full border border-gray-300 rounded p-2 mb-4 font-mono"
//       ></textarea>

//       <div className="space-x-2">
//         <button
//           onClick={handleRun}
//           disabled={loading}
//           className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
//         >
//           Run Code
//         </button>
//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
//         >
//           Submit
//         </button>
//       </div>

//       {/* Results */}
//       {results.length > 0 && (
//         <div className="mt-6">
//           <h3 className="font-bold mb-2">
//             Results ({passedCount}/{totalCount} Passed)
//           </h3>
//           {results.map((r, idx) => (
//             <div
//               key={idx}
//               className={`p-3 rounded mb-2 ${
//                 r.pass ? "bg-green-100" : "bg-red-100"
//               }`}
//             >
//               <p><strong>Input:</strong> {r.input}</p>
//               <p><strong>Expected Output:</strong> {r.expected}</p>
//               <p><strong>Actual Output:</strong> {r.actual}</p>
//               <p><strong>Status:</strong> {r.status}</p>
//               <p>{r.pass ? "✅ Passed" : "❌ Failed"}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, runTransaction } from "firebase/firestore";
import Link from "next/link";

export default function SolveQuestionPage() {
  const { id } = useParams();
  const router = useRouter();

  const [question, setQuestion] = useState(null);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("// Write your code here");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const docRef = useMemo(() => (id ? doc(db, "questions", id) : null), [id]);

  // Fetch question
  useEffect(() => {
    async function fetchQuestion() {
      if (!docRef) return;
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setQuestion({ id: snap.id, ...snap.data() });
        if (snap.data().starterCode) setCode(snap.data().starterCode);
      } else {
        setQuestion(undefined);
      }
    }
    fetchQuestion();
  }, [docRef]);

  const judgeLanguages = {
    javascript: "javascript",
    python: "python",
    java: "java",
    c: "c",
  };

  async function runCode(testCases) {
    if (!testCases?.length) return [];

    setLoading(true);
    const allResults = [];

    for (let tc of testCases) {
      try {
        const res = await fetch("/api/compile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language: judgeLanguages[language],
            source: code,
            stdin: tc.input,
          }),
        });

        const data = await res.json();
        const actual = (data.stdout || "").trim();
        const expected = (tc.output || "").trim();

        allResults.push({
          input: tc.input,
          expected,
          actual,
          status: data.status?.description || "Error",
          pass: actual.toLowerCase() === expected.toLowerCase(),
        });
      } catch {
        allResults.push({
          input: tc.input,
          expected: tc.output,
          actual: "Error",
          status: "Error",
          pass: false,
        });
      }
    }

    setResults(allResults);
    setLoading(false);
    return allResults;
  }

  async function handleRun() {
    if (!question) return;
    await runCode(question.testCases.filter((tc) => !tc.hidden));
  }

  async function handleSubmit() {
    if (!question || !docRef) return;
    setSubmitting(true);
    try {
      const res = await runCode(question.testCases);
      if (res.every((r) => r.pass)) {
        await runTransaction(db, async (tx) => {
          const snap = await tx.get(docRef);
          if (!snap.exists()) throw new Error("Question not found");
          tx.update(docRef, { solvers: (snap.data().solvers || 0) + 1 });
        });
        setToast({ type: "success", msg: "✅ All test cases passed!" });
      } else {
        setToast({ type: "error", msg: "❌ Some test cases failed!" });
      }
    } catch {
      setToast({ type: "error", msg: "Submission failed!" });
    } finally {
      setSubmitting(false);
      setTimeout(() => setToast(null), 3000);
    }
  }

  if (question === undefined)
    return (
      <div className="p-10">
        <p>❌ Question not found.</p>
        <Link href="practice/coding" className="text-cyan-700 underline">
          Back to list
        </Link>
      </div>
    );

  if (!question) return <div className="p-10">Loading...</div>;

  const passedCount = results.filter((r) => r.pass).length;
  const totalCount = results.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-blue-50 to-cyan-100 p-8 md:p-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <Link href="/practice/coding">
          <button className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow">
            Back
          </button>
        </Link>
        <div className="flex gap-3 mt-4 md:mt-0">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-3 py-2 shadow focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="c">C</option>
          </select>

          <button
            onClick={handleRun}
            disabled={loading}
            className={`px-6 py-2 rounded-lg shadow text-white ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Running..." : "Run Code"}
          </button>

          <button
            onClick={handleSubmit}
            disabled={submitting || loading}
            className={`px-6 py-2 rounded-lg shadow text-white ${
              submitting ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div
          className={`mb-6 rounded p-3 text-white text-center font-medium ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Question & Test Cases */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <h2 className="text-2xl font-bold mb-4">{question.title}</h2>
          <p className="text-gray-700 mb-6">{question.description}</p>

          <h3 className="text-lg font-semibold text-cyan-600 mb-3">Sample Test Cases</h3>
          <ul className="space-y-3">
            {question.testCases
              .filter((tc) => !tc.hidden)
              .map((tc, idx) => (
                <li key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <p>
                    <span className="font-semibold">Input:</span> {tc.input}
                  </p>
                  <p>
                    <span className="font-semibold">Output:</span> {tc.output}
                  </p>
                </li>
              ))}
          </ul>
        </div>

        {/* Right: Code Editor & Results */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-2">Code Editor</h3>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={15}
              className="w-full border border-gray-300 rounded p-3 font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          {results.length > 0 && (
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <h3 className="text-lg font-bold mb-4">
                Results ({passedCount}/{totalCount} Passed)
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {results.map((r, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded border ${
                      r.pass ? "bg-green-50 border-green-300" : "bg-red-50 border-red-300"
                    }`}
                  >
                    <p>
                      <span className="font-semibold">Input:</span> {r.input}
                    </p>
                    <p>
                      <span className="font-semibold">Expected:</span> {r.expected}
                    </p>
                    <p>
                      <span className="font-semibold">Actual:</span> {r.actual}
                    </p>
                    <p>
                      <span className="font-semibold">Status:</span> {r.status}
                    </p>
                    <p className="font-semibold">{r.pass ? "✅ Passed" : "❌ Failed"}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
