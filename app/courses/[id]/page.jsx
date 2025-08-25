


// "use client";

// import { useParams } from "next/navigation";
// import { useState } from "react";
// import { PlayCircle, FileText, Radio } from "lucide-react";

// export default function CourseDetails() {
//   const { id } = useParams();

//   const courseData = {
//     crt: {
//       title: "CRT Training",
//       description:
//         "Master CRT fundamentals and advanced concepts in aptitude, reasoning, and soft skills to crack placements.",
//       image: "/crtimg.jpg",
//       overview: [
//         "Aptitude practice sessions",
//         "Logical reasoning mastery",
//         "Soft skills & interview prep",
//         "Mock tests & feedback",
//         "Placement strategy guidance",
//       ],
//     },
//     python: {
//       title: "Python Fullstack",
//       description:
//         "Build scalable apps with Python, Django & React in this complete fullstack development course.",
//       image: "/pythonimg.jpeg",
//       overview: [
//         "Core Python programming",
//         "Django backend framework",
//         "React frontend development",
//         "REST API & authentication",
//         "Deployment & scaling apps",
//       ],
//     },
//     java: {
//       title: "Java Fullstack",
//       description:
//         "Fullstack mastery with Java, Spring Boot & Angular for enterprise-level applications.",
//       image: "/javaimg.jpg",
//       overview: [
//         "Java OOP fundamentals",
//         "Spring Boot backend",
//         "Angular frontend",
//         "Database integration",
//         "Real-world projects",
//       ],
//     },
//     workshop: {
//       title: "Workshop Series",
//       description:
//         "Hands-on workshops for practical learning in trending technologies.",
//       image: "/workshopimg.jpg",
//       overview: [
//         "Live coding workshops",
//         "AI & ML basics",
//         "Web3 introduction",
//         "Cloud fundamentals",
//         "Capstone mini-projects",
//       ],
//     },
//   };

//   const course = courseData[id];

//   const syllabus = Array.from({ length: 100 }, (_, i) => ({
//     day: i + 1,
//     liveLink: `https://live.example.com/day${i + 1}`,
//     video: `https://www.youtube.com/embed/dQw4w9WgXcQ?day=${i + 1}`,
//     assessment: `https://assessment.example.com/day${i + 1}`,
//   }));

//   // ✅ No TypeScript here, just plain JS
//   const [openDay, setOpenDay] = useState(null);
//   const [openVideoDay, setOpenVideoDay] = useState(null);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-cyan-100 text-gray-800 p-10">
//       {/* Header */}
//       <div className="max-w-4xl mx-auto text-center mb-12">
//         <img
//           src={course.image}
//           alt={course.title}
//           className="w-full max-h-72 object-cover rounded-xl mb-6 shadow-lg"
//         />
//         <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
//           {course.title}
//         </h1>
//         <p className="text-gray-700 text-lg line-clamp-2">
//           {course.description}
//         </p>
//       </div>

//       {/* Short Syllabus Overview */}
//       <div className="max-w-3xl mx-auto mb-10">
//         <h2 className="text-2xl font-semibold mb-4 text-cyan-600">
//           Syllabus Overview
//         </h2>
//         <ul className="list-disc list-inside space-y-2 text-gray-700">
//           {course.overview.map((line, idx) => (
//             <li key={idx}>{line}</li>
//           ))}
//         </ul>
//       </div>

//       {/* Programme (100 Days) */}
//       <div className="max-w-3xl mx-auto">
//         <h2 className="text-2xl font-semibold mb-6 text-cyan-600">
//           Programme (100 Days)
//         </h2>

//         <div className="space-y-4">
//           {syllabus.map((day) => (
//             <div
//               key={day.day}
//               className="border border-gray-300 rounded-lg overflow-hidden shadow-sm"
//             >
//               {/* Accordion Header */}
//               <button
//                 onClick={() =>
//                   setOpenDay(openDay === day.day ? null : day.day)
//                 }
//                 className="w-full flex justify-between items-center px-4 py-3 bg-gray-200 hover:bg-gray-300"
//               >
//                 <span className="font-medium">Day {day.day}</span>
//                 <span className="text-xl">
//                   {openDay === day.day ? "−" : "+"}
//                 </span>
//               </button>

//               {/* Accordion Content */}
//               {openDay === day.day && (
//                 <div className="p-4 bg-white flex flex-col gap-4">
//                   {/* Buttons Row */}
//                   <div className="flex flex-wrap gap-4">
//                     <a
//                       href={day.liveLink}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <Radio size={18} /> Live Class
//                     </a>

//                     {/* Video Button (toggles iframe) */}
//                     <button
//                       onClick={() =>
//                         setOpenVideoDay(
//                           openVideoDay === day.day ? null : day.day
//                         )
//                       }
//                       className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <PlayCircle size={18} />{" "}
//                       {openVideoDay === day.day ? "Hide Video" : "Watch Video"}
//                     </button>

//                     <a
//                       href={day.assessment}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <FileText size={18} /> Assessment
//                     </a>
//                   </div>

//                   {/* ✅ Video iframe appears only when clicked */}
//                   {openVideoDay === day.day && (
//                     <div className="w-full aspect-video rounded-lg overflow-hidden shadow-md border border-gray-300">
//                       <iframe
//                         src={day.video}
//                         title={`Day ${day.day} Video`}
//                         className="w-full h-full"
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                         allowFullScreen
//                       ></iframe>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { PlayCircle, FileText, Radio, BookOpen, FileDown, FileArchive } from "lucide-react";

export default function CourseDetails() {
  const { id } = useParams();

  const courseData = {
    crt: {
      title: "CRT Training",
      description:
        "Master CRT fundamentals and advanced concepts in aptitude, reasoning, and soft skills to crack placements.",
      image: "/crtimg.jpg",
      overview: [
        "Aptitude practice sessions",
        "Logical reasoning mastery",
        "Soft skills & interview prep",
        "Mock tests & feedback",
        "Placement strategy guidance",
      ],
    },
    python: {
      title: "Python Fullstack",
      description:
        "Build scalable apps with Python, Django & React in this complete fullstack development course.",
      image: "/pythonimg.jpeg",
      overview: [
        "Core Python programming",
        "Django backend framework",
        "React frontend development",
        "REST API & authentication",
        "Deployment & scaling apps",
      ],
    },
    java: {
      title: "Java Fullstack",
      description:
        "Fullstack mastery with Java, Spring Boot & Angular for enterprise-level applications.",
      image: "/javaimg.jpg",
      overview: [
        "Java OOP fundamentals",
        "Spring Boot backend",
        "Angular frontend",
        "Database integration",
        "Real-world projects",
      ],
    },
    workshop: {
      title: "Workshop Series",
      description:
        "Hands-on workshops for practical learning in trending technologies.",
      image: "/workshopimg.jpg",
      overview: [
        "Live coding workshops",
        "AI & ML basics",
        "Web3 introduction",
        "Cloud fundamentals",
        "Capstone mini-projects",
      ],
    },
  };

  const course = courseData[id];

  // Each day syllabus
  const syllabus = Array.from({ length: 100 }, (_, i) => ({
    day: i + 1,
    liveLink: `https://live.example.com/day${i + 1}`,
    video: `https://www.youtube.com/embed/dQw4w9WgXcQ?day=${i + 1}`,
    assessment: `https://assessment.example.com/day${i + 1}`,
    topics: [`Introduction for Day ${i + 1}`, `Deep dive into concepts`, `Practice problems`],
    pdf: `https://files.example.com/day${i + 1}.pdf`,
    docs: `https://docs.example.com/day${i + 1}.docx`,
  }));

  const [openDay, setOpenDay] = useState(null);
  const [openVideoDay, setOpenVideoDay] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-cyan-100 text-gray-800 p-10">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <img
          src={course.image}
          alt={course.title}
          className="w-full max-h-72 object-cover rounded-xl mb-6 shadow-lg"
        />
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
          {course.title}
        </h1>
        <p className="text-gray-700 text-lg line-clamp-2">{course.description}</p>
      </div>

      {/* Short Syllabus Overview */}
      <div className="max-w-3xl mx-auto mb-10">
        <h2 className="text-2xl font-semibold mb-4 text-cyan-600">
          Syllabus Overview
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {course.overview.map((line, idx) => (
            <li key={idx}>{line}</li>
          ))}
        </ul>
      </div>

      {/* Programme (100 Days) */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-cyan-600">
          Programme (100 Days)
        </h2>

        <div className="space-y-4">
          {syllabus.map((day) => (
            <div
              key={day.day}
              className="border border-gray-300 rounded-lg overflow-hidden shadow-sm"
            >
              {/* Accordion Header */}
              <button
                onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
                className="w-full flex justify-between items-center px-4 py-3 bg-gray-200 hover:bg-gray-300"
              >
                <span className="font-medium">Day {day.day}</span>
                <span className="text-xl">
                  {openDay === day.day ? "−" : "+"}
                </span>
              </button>

              {/* Accordion Content */}
              {openDay === day.day && (
                <div className="p-4 bg-white flex flex-col gap-4">
                  {/* Topics List */}
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-600 flex items-center gap-2 mb-2">
                      <BookOpen size={18} /> Topics
                    </h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {day.topics.map((topic, idx) => (
                        <li key={idx}>{topic}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Buttons Row */}
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={day.liveLink}
                      target="_blank"
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition"
                    >
                      <Radio size={18} /> Live Class
                    </a>

                    {/* Video Button */}
                    <button
                      onClick={() =>
                        setOpenVideoDay(openVideoDay === day.day ? null : day.day)
                      }
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
                    >
                      <PlayCircle size={18} />{" "}
                      {openVideoDay === day.day ? "Hide Video" : "Watch Video"}
                    </button>

                    <a
                      href={day.assessment}
                      target="_blank"
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
                    >
                      <FileText size={18} /> Assessment
                    </a>

                    <a
                      href={day.pdf}
                      target="_blank"
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-md transition"
                    >
                      <FileDown size={18} /> PDF
                    </a>

                    <a
                      href={day.docs}
                      target="_blank"
                      className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg shadow-md transition"
                    >
                      <FileArchive size={18} /> Docs
                    </a>
                  </div>

                  {/* Video Player */}
                  {openVideoDay === day.day && (
                    <div className="w-full aspect-video rounded-lg overflow-hidden shadow-md border border-gray-300">
                      <iframe
                        src={day.video}
                        title={`Day ${day.day} Video`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
