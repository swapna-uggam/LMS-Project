


// "use client";

// import { useRouter } from "next/navigation";

// export default function Courses() {
//   const router = useRouter();

//   const courses = [
//     {
//       id: "crt",
//       name: "CRT",
//       description: "Complete CRT fundamentals and advanced concepts.",
//       image: "crtimg.jpg",
//     },
//     {
//       id: "python",
//       name: "Python Fullstack",
//       description: "Build fullstack applications with Python.",
//       image: "pythonimg.jpeg",
//     },
//     {
//       id: "java",
//       name: "Java Fullstack",
//       description: "Master Java backend and frontend development.",
//       image: "javaimg.jpg",
//     },
//     {
//       id: "workshop",
//       name: "Workshop",
//       description: "Hands-on workshops for practical learning.",
//       image: "workshopimg.jpg",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-gray-700 to-blue-800 p-10">
//       <h1 className="text-5xl font-extrabold text-center mb-14 text-white tracking-wide">
//         Choose Your <span className="text-cyan-400">Path</span>
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
//         {courses.map((course) => (
//           <div
//             key={course.id}
//             onClick={() => router.push(`/courses/${course.id}`)}
//             className="relative group backdrop-blur-lg bg-white/10 rounded-3xl overflow-hidden 
//                        border border-white/20 shadow-lg cursor-pointer 
//                        hover:border-cyan-400 hover:shadow-cyan-500/50 transition-all duration-300"
//           >
//             {/* Course Image */}
//             <div className="h-52 overflow-hidden">
//               <img
//                 src={course.image}
//                 alt={course.name}
//                 className="w-full h-full object-cover opacity-80 group-hover:opacity-100 
//                            transform group-hover:scale-110 transition duration-500"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-6 text-white">
//               <h3 className="text-2xl font-semibold mb-3">{course.name}</h3>
//               <p className="text-gray-300 text-sm mb-4">{course.description}</p>

//               {/* Button with neon glow */}
//               <button className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-300 
//                                  rounded-lg text-sm font-medium 
//                                  group-hover:bg-cyan-500/40 group-hover:text-white
//                                  shadow-md group-hover:shadow-cyan-400/60 transition">
//                 View Course →
//               </button>
//             </div>

//             {/* Neon border effect */}
//             <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400 rounded-3xl transition"></div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

//-----------------------------------------------------------

// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";
// import { db, firestoreHelpers } from "../../lib/firebase";
// import CheckAuth from "@/lib/CheckAuth";

// export default function CoursesPage() {
//   const router = useRouter();
//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//     async function fetchCourses() {
//       try {
//         const snap = await firestoreHelpers.getDocs(
//           firestoreHelpers.collection(db, "courses")
//         );
//         setCourses(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
//       } catch (err) {
//         console.error("❌ Error fetching courses:", err);
//       }
//     }
//     fetchCourses();
//   }, []);

//   return (
//     <CheckAuth>
//       <div className="min-h-screen bg-gradient-to-br from-black via-gray-700 to-blue-800 p-10">
//         <h1 className="text-5xl font-extrabold text-center mb-14 text-white tracking-wide">
//           Choose Your <span className="text-cyan-400">Path</span>
//         </h1>

//         {courses.length === 0 ? (
//           <p className="text-center text-gray-300">No courses available.</p>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
//             {courses.map((course) => (
//               <div
//                 key={course.id}
//                 onClick={() => router.push(`/courses/${course.id}`)}
//                 className="relative group backdrop-blur-lg bg-white/10 rounded-3xl overflow-hidden 
//                            border border-white/20 shadow-lg cursor-pointer 
//                            hover:border-cyan-400 hover:shadow-cyan-500/50 transition-all duration-300"
//               >
//                 {/* Course Image */}
//                 <div className="h-52 overflow-hidden">
//                   <img
//                     src={course.image || "/default-course.jpg"} // fallback image
//                     alt={course.title || "Course"}
//                     className="w-full h-full object-cover opacity-80 group-hover:opacity-100 
//                                transform group-hover:scale-110 transition duration-500"
//                   />
//                 </div>

//                 {/* Content */}
//                 <div className="p-6 text-white">
//                   <h3 className="text-2xl font-semibold mb-3">{course.title}</h3>
//                   <p className="text-gray-300 text-sm mb-4">{course.description}</p>

//                   {/* Button with neon glow */}
//                   <button className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-300 
//                                      rounded-lg text-sm font-medium 
//                                      group-hover:bg-cyan-500/40 group-hover:text-white
//                                      shadow-md group-hover:shadow-cyan-400/60 transition">
//                     View Course →
//                   </button>
//                 </div>

//                 {/* Neon border effect */}
//                 <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400 rounded-3xl transition"></div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </CheckAuth>
//   );
// }

//--------------------------------------------------------
"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { db, firestoreHelpers } from "../../lib/firebase";
import CheckAuth from "../../lib/CheckAuth";
export default function CoursesPage() {
  const router = useRouter();
  const [courses, setCourses] = useState([]);

  // Fixed image mapping for your UI design
  const imageMap = {
    crt: "crt1.jpeg",
    python: "pythonimg.jpeg",
    java: "javaimg.jpg",
    workshop: "workshopimg.jpg",
  };

  useEffect(() => {
    async function fetchCourses() {
      try {
        const snap = await firestoreHelpers.getDocs(
          firestoreHelpers.collection(db, "courses")
        );
        setCourses(snap.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("❌ Error fetching courses:", err);
      }
    }
    fetchCourses();
  }, []);

  return (
    <CheckAuth>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-700 to-blue-800 p-10">
        <h1 className="text-5xl font-extrabold text-center mb-14 text-white tracking-wide">
          Choose Your <span className="text-cyan-400">Path</span>
        </h1>

        {courses.length === 0 ? (
          <p className="text-center text-gray-300">No courses available.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {courses.map((course) => (
              <div
                key={course.id}
                onClick={() => router.push(`/courses/${course.id}`)}
                className="relative group backdrop-blur-lg bg-white/10 rounded-3xl overflow-hidden 
                           border border-white/20 shadow-lg cursor-pointer 
                           hover:border-cyan-400 hover:shadow-cyan-500/50 transition-all duration-300"
              >
                {/* Course Image */}
                <div className="h-52 overflow-hidden">
                  <img
                    src={imageMap[course.id] || "/default-course.jpg"} // use fixed UI images
                    alt={course.title || "Course"}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 
                               transform group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-semibold mb-3">{course.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{course.description}</p>

                  {/* Button with neon glow */}
                  <button className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-300 
                                     rounded-lg text-sm font-medium 
                                     group-hover:bg-cyan-500/40 group-hover:text-white
                                     shadow-md group-hover:shadow-cyan-400/60 transition">
                    View Course →
                  </button>
                </div>

                {/* Neon border effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400 rounded-3xl transition"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </CheckAuth>
  );
}

//-------------------------------------------------------------------

