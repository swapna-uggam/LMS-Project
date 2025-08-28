


"use client";

import CheckAuth from "../../lib/CheckAuth";
import { useRouter } from "next/navigation";


export default function PracticePage() {
  const router = useRouter();

  const topics = [
    {
      id: "java",
      name: "Java",
      description: "Test your Java knowledge with MCQs.",
      image: "/javaimg.jpg",
    },
    {
      id: "crt",
      name: "CRT",
      description: "Aptitude & reasoning practice for placements.",
      image: "/crt1.jpeg",
    },
    {
      id: "c",
      name: "C Programming",
      description: "Fundamentals and advanced C language practice.",
      image: "/cimage.jpg",
    },
    {
      id: "python",
      name: "Python",
      description: "Python coding & problem-solving MCQs.",
      image: "/pythonimg.jpeg",
    },
    {
      id: "react",
      name: "React",
      description: "Frontend mastery with React MCQs.",
      image: "/react.jpg",
    },
  ];

  return (
    <CheckAuth>
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-10 text-white">
      <h1 className="text-4xl font-bold text-center mb-12">
        Practice <span className="text-cyan-400">session</span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {topics.map((topic) => (
          <div
            key={topic.id}
            className="bg-white/10 border border-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-cyan-500/40 hover:border-cyan-400 transition cursor-pointer"
          >
            <img
              src={topic.image}
              alt={topic.name}
              className="h-40 w-full object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2">{topic.name}</h2>
              <p className="text-gray-300 mb-4 text-sm">{topic.description}</p>
              <button
                onClick={() => router.push(`/practice/${topic.id}`)}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg shadow-md text-white font-medium"
              >
                Click to Start →
              </button>
            </div>
          </div>
        ))}

        {/* Extra Card: Coding Questions */}
        <div
          className="bg-white/10 border border-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-cyan-500/40 hover:border-cyan-400 transition cursor-pointer"
        >
          <img
            src="codingimg.jpg" // <-- put your coding image here
            alt="Coding Questions"
            className="h-40 w-full object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold mb-2">Coding Questions</h2>
            <p className="text-gray-300 mb-4 text-sm">
              Solve coding challenges and improve your problem-solving skills.
            </p>
            <button
              onClick={() => router.push("/practice/coding")}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg shadow-md text-white font-medium"
            >
              Start Coding →
            </button>
          </div>
        </div>
      </div>
    </div>
    </CheckAuth>
  );
}





// "use client";

// import { useRouter } from "next/navigation";

// export default function PracticePage() {
//   const router = useRouter();

//   const topics = [
//     {
//       id: "java",
//       name: "Java",
//       description: "Test your Java knowledge with MCQs.",
//       image: "/javaimg.jpg",
//     },
//     {
//       id: "crt",
//       name: "CRT",
//       description: "Aptitude & reasoning practice for placements.",
//       image: "/crtimg.jpg",
//     },
//     {
//       id: "c",
//       name: "C Programming",
//       description: "Fundamentals and advanced C language practice.",
//       image: "/cimg.jpeg",
//     },
//     {
//       id: "python",
//       name: "Python",
//       description: "Python coding & problem-solving MCQs.",
//       image: "/pythonimg.jpeg",
//     },
//     {
//       id: "react",
//       name: "React",
//       description: "Frontend mastery with React MCQs.",
//       image: "/react.jpg",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-10 text-white">
//       <h1 className="text-4xl font-bold text-center mb-12">
//         Practice <span className="text-cyan-400">session</span>
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
//         {topics.map((topic) => (
//           <div
//             key={topic.id}
//             className="bg-white/10 border border-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-cyan-500/40 hover:border-cyan-400 transition cursor-pointer"
//           >
//             <div className="h-40 w-full overflow-hidden">
//               <img
//                 src={topic.image}
//                 alt={topic.name}
//                 className="h-full w-full object-cover"
//               />
//             </div>
//             <div className="p-6">
//               <h2 className="text-2xl font-semibold mb-2">{topic.name}</h2>
//               <p className="text-gray-300 mb-4 text-sm">{topic.description}</p>
//               <button
//                 onClick={() => router.push(`/practice/${topic.id}`)}
//                 className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg shadow-md text-white font-medium"
//               >
//                 Click to Start →
//               </button>
//             </div>
//           </div>
//         ))}

//         {/* Extra Card: Coding Questions */}
//         <div className="bg-white/10 border border-gray-700 rounded-2xl shadow-lg overflow-hidden hover:shadow-cyan-500/40 hover:border-cyan-400 transition cursor-pointer">
//           <div className="h-40 w-full overflow-hidden">
//             <img
//               src="codingimg.jpg" // <-- put your coding image here
//               alt="Coding Questions"
//               className="h-full w-full object-cover"
//             />
//           </div>
//           <div className="p-6">
//             <h2 className="text-2xl font-semibold mb-2">Coding Questions</h2>
//             <p className="text-gray-300 mb-4 text-sm">
//               Solve coding challenges and improve your problem-solving skills.
//             </p>
//             <button
//               onClick={() => router.push("/practice/coding")}
//               className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg shadow-md text-white font-medium"
//             >
//               Start Coding →
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
