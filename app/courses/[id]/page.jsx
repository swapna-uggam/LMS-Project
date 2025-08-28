// "use client";

// import { useParams } from "next/navigation";
// import { useState } from "react";
// import { PlayCircle, FileText, Radio, BookOpen, FileDown, FileArchive, Video } from "lucide-react";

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
//     recordedLink: `https://recorded.example.com/day${i + 1}`, // new recorded session link
//     video: `https://www.youtube.com/embed/dQw4w9WgXcQ?day=${i + 1}`,
//     assessment: `https://assessment.example.com/day${i + 1}`,
//     topics: [`Introduction for Day ${i + 1}`, `Deep dive into concepts`, `Practice problems`],
//     pdf: `https://files.example.com/day${i + 1}.pdf`,
//     docs: `https://docs.example.com/day${i + 1}.docx`,
//   }));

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
//         <p className="text-gray-700 text-lg line-clamp-2">{course.description}</p>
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
//                 onClick={() => setOpenDay(openDay === day.day ? null : day.day)}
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
//                   {/* Topics List */}
//                   <div>
//                     <h3 className="text-lg font-semibold text-cyan-600 flex items-center gap-2 mb-2">
//                       <BookOpen size={18} /> Topics
//                     </h3>
//                     <ul className="list-disc list-inside text-gray-700 space-y-1">
//                       {day.topics.map((topic, idx) => (
//                         <li key={idx}>{topic}</li>
//                       ))}
//                     </ul>
//                   </div>

//                   {/* Buttons Row */}
//                   <div className="flex flex-wrap gap-4">
//                     <a
//                       href={day.liveLink}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <Radio size={18} /> Live Class
//                     </a>

//                     {/* Recorded Session */}
//                     <a
//                       href={day.recordedLink}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <Video size={18} /> Recorded Session
//                     </a>

//                     {/* Video Button */}
//                     <button
//                       onClick={() =>
//                         setOpenVideoDay(openVideoDay === day.day ? null : day.day)
//                       }
//                       className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <PlayCircle size={18} /> {openVideoDay === day.day ? "Hide Video" : "Watch Video"}
//                     </button>

//                     <a
//                       href={day.assessment}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <FileText size={18} /> Assessment
//                     </a>

//                     <a
//                       href={day.pdf}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <FileDown size={18} /> PDF
//                     </a>

//                     <a
//                       href={day.docs}
//                       target="_blank"
//                       className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg shadow-md transition"
//                     >
//                       <FileArchive size={18} /> Docs
//                     </a>
//                   </div>

//                   {/* Video Player */}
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



//----------------------------------------------------------------------


"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../../../lib/firebase";
import {
  doc,
  getDoc,
  getDocs,
  collection,
  query,
  where,
  orderBy, // ✅ added
} from "firebase/firestore";
import CheckAuth from "../../../lib/CheckAuth";

import {
  PlayCircle,
  FileText,
  Radio,
  BookOpen,
  FileDown,
  FileArchive,
  Video,
} from "lucide-react";

export default function CourseDetailsPage() {
  const { id: courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [accessibleChapters, setAccessibleChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openDay, setOpenDay] = useState(null);
  const [openVideoDay, setOpenVideoDay] = useState(null);

  const fetchData = async (user) => {
    let allowedChapters = [];

    try {
      // Get student data
      const directRef = doc(db, "students", user.uid);
      const directSnap = await getDoc(directRef);
      let studentData = null;

      if (directSnap.exists()) {
        studentData = directSnap.data();
      } else {
        const q = query(
          collection(db, "students"),
          where("uid", "==", user.uid)
        );
        const qSnap = await getDocs(q);
        if (!qSnap.empty) {
          studentData = qSnap.docs[0].data();
        }
      }

      if (studentData?.chapterAccess && studentData.chapterAccess[courseId]) {
        allowedChapters = studentData.chapterAccess[courseId];
      }
      setAccessibleChapters(allowedChapters);

      // Course details
      const courseRef = doc(db, "courses", courseId);
      const courseSnap = await getDoc(courseRef);
      if (courseSnap.exists()) {
        setCourse(courseSnap.data());
      }

      // ✅ Chapters (ordered by "order" field)
      const chaptersRef = collection(db, "courses", courseId, "chapters");
      const chapterQuery = query(chaptersRef, orderBy("order", "asc"));
      const chapterSnap = await getDocs(chapterQuery);

      const chapterData = chapterSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setChapters(chapterData);

      // Assignments
      const assignmentsRef = collection(db, "courses", courseId, "assignments");
      const assignmentSnap = await getDocs(assignmentsRef);
      setAssignments(
        assignmentSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      );
    } catch (err) {
      console.error("❌ Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        fetchData(user);
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [courseId]);

  if (loading) return <div className="p-8">Loading course details...</div>;
  if (!course) return <div className="p-8">Course not found.</div>;

  return (
    <CheckAuth>
      <div className="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-cyan-100 text-gray-800 p-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          {course.image && (
            <img
              src={course.image}
              alt={course.title}
              className="w-full max-h-72 object-cover rounded-xl mb-6 shadow-lg"
            />
          )}
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            {course.title}
          </h1>
          <p className="text-gray-700 text-lg line-clamp-2">
            {course.description}
          </p>
        </div>

        {/* Syllabus Overview */}
        {course.syllabus && (
          <div className="max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-600">
              Syllabus Overview
            </h2>
            <p className="bg-gray-50 p-4 rounded border">{course.syllabus}</p>
          </div>
        )}

        {/* Chapters (Programme) */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-6 text-cyan-600">
            Programme
          </h2>

          <div className="space-y-4">
            {chapters.map((chapter, index) => {
              const hasAccess = accessibleChapters.includes(chapter.id);

              return (
                <div
                  key={chapter.id}
                  className="border border-gray-300 rounded-lg overflow-hidden shadow-sm"
                >
                  {/* Accordion Header */}
                  <button
                    disabled={!hasAccess}
                    onClick={() =>
                      setOpenDay(openDay === chapter.id ? null : chapter.id)
                    }
                    className={`w-full flex justify-between items-center px-4 py-3 ${
                      hasAccess
                        ? "bg-gray-200 hover:bg-gray-300"
                        : "bg-gray-100 cursor-not-allowed text-gray-400"
                    }`}
                  >
                    <span className="font-medium">
                      Day {index + 1}: {chapter.title}
                    </span>
                    <span className="text-xl">
                      {openDay === chapter.id ? "−" : "+"}
                    </span>
                  </button>

                  {/* Accordion Content */}
                  {openDay === chapter.id && (
                    <div className="p-4 bg-white flex flex-col gap-4">
                      {/* Topics */}
                      {chapter.topics && (
                        <div>
                          <h3 className="text-lg font-semibold text-cyan-600 flex items-center gap-2 mb-2">
                            <BookOpen size={18} /> Topics
                          </h3>
                          <ul className="list-disc list-inside text-gray-700 space-y-1">
                            {chapter.topics
                              .split(".")
                              .map(
                                (topic, idx) =>
                                  topic.trim() && (
                                    <li key={idx}>{topic.trim()}</li>
                                  )
                              )}
                          </ul>
                        </div>
                      )}

                      {/* Buttons */}
                      <div className="flex flex-wrap gap-4">
                        {chapter.liveClassLink && (
                          <a
                            href={chapter.liveClassLink}
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition"
                          >
                            <Radio size={18} /> Live Class
                          </a>
                        )}

                        {chapter.recordedClassLink && (
                          <a
                            href={chapter.recordedClassLink}
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg shadow-md transition"
                          >
                            <Video size={18} /> Recorded Session
                          </a>
                        )}

                        {chapter.video && (
                          <button
                            onClick={() =>
                              setOpenVideoDay(
                                openVideoDay === chapter.id ? null : chapter.id
                              )
                            }
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
                          >
                            <PlayCircle size={18} />{" "}
                            {openVideoDay === chapter.id
                              ? "Hide Video"
                              : "Watch Video"}
                          </button>
                        )}

                        {chapter.assessment && (
                          <a
                            href={chapter.assessment}
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
                          >
                            <FileText size={18} /> Assessment
                          </a>
                        )}

                        {chapter.pdfDocument && (
                          <a
                            href={chapter.pdfDocument}
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-md transition"
                          >
                            <FileDown size={18} /> PDF
                          </a>
                        )}

                        {chapter.classDocs && (
                          <a
                            href={chapter.classDocs}
                            target="_blank"
                            className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg shadow-md transition"
                          >
                            <FileArchive size={18} /> Docs
                          </a>
                        )}
                      </div>

                      {/* Video */}
                      {openVideoDay === chapter.id && chapter.video && (
                        <div className="w-full aspect-video rounded-lg overflow-hidden shadow-md border border-gray-300">
                          <iframe
                            src={chapter.video}
                            title={chapter.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Assignments */}
        <div className="max-w-3xl mx-auto mt-12">
          <h2 className="text-2xl font-semibold mb-6 text-cyan-600">
            Assignments
          </h2>
          {assignments.length > 0 ? (
            <div className="space-y-3">
              {assignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="p-4 border rounded-lg bg-white shadow-sm"
                >
                  <h4 className="font-semibold">{assignment.title}</h4>
                  <p className="text-sm text-gray-600">
                    Due: {assignment.dueDate}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">No assignments available.</p>
          )}
        </div>
      </div>
    </CheckAuth>
  );
}



