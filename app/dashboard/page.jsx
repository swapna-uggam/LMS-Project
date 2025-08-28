


// "use client";

// import {
//   BookOpen,
//   Activity,
//   Clock,
//   CheckCircle,
//   PlayCircle,
// } from "lucide-react";
// import { motion } from "framer-motion";
// import { useRouter } from "next/navigation"; // ✅ Import useRouter

// // ✅ Capitalized component name
// export default function dashboard() {
//   const router = useRouter(); // ✅ Define router

//   const user = {
//     name: "John Doe",
//     profilePic: "/profile.jpg", // place in /public
//   };

//   const courses = [
//     { id: 1, title: "Python for Beginners", progress: 65 },
//     { id: 2, title: "Advanced JavaScript", progress: 40 },
//     { id: 3, title: "UI/UX Design Basics", progress: 85 },
//   ];

//   const activities = [
//     {
//       id: 1,
//       text: "Completed Lesson 5 - Components in React",
//       time: "2h ago",
//       icon: <CheckCircle className="w-5 h-5 text-green-500" />,
//     },
//     {
//       id: 2,
//       text: "Started Advanced JavaScript course",
//       time: "1d ago",
//       icon: <PlayCircle className="w-5 h-5 text-blue-500" />,
//     },
//     {
//       id: 3,
//       text: "Completed Quiz on HTML & CSS",
//       time: "3d ago",
//       icon: <CheckCircle className="w-5 h-5 text-green-500" />,
//     },
//   ];

//   // ✅ Logout handler
//   const handleLogout = () => {
//     router.push("/"); // change to "/" if your home is at root
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-10">
//         <h1 className="text-3xl font-bold">Dashboard</h1>
//         <button
//           onClick={handleLogout}
//           className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
//         >
//           Log Out
//         </button>
//       </div>

//       {/* Profile (Centered at Top) */}
//       <motion.div
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="flex flex-col items-center text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white p-8 rounded-3xl shadow-xl w-fit mx-auto mb-12"
//       >
//         <img
//           src={user.profilePic}
//           alt="Profile"
//           className="w-20 h-20 rounded-full border-4 border-white shadow-lg mb-4"
//         />
//         <h3 className="text-2xl font-bold">{user.name}</h3>
//         {/* <p className="text-white/90">Enrolled CRT</p> */}
//       </motion.div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <BookOpen className="w-8 h-8 text-blue-500" />
//           <div>
//             <h4 className="font-bold text-lg">3</h4>
//             <p className="text-gray-600">Active Courses</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <Activity className="w-8 h-8 text-green-500" />
//           <div>
//             <h4 className="font-bold text-lg">78%</h4>
//             <p className="text-gray-600">Overall Progress</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <Clock className="w-8 h-8 text-purple-500" />
//           <div>
//             <h4 className="font-bold text-lg">12h</h4>
//             <p className="text-gray-600">Study Time</p>
//           </div>
//         </div>
//       </div>

//       {/* Courses */}
//       <h2 className="text-2xl font-bold mb-6">Your Courses</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
//         {courses.map((course) => (
//           <div
//             key={course.id}
//             className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6 flex flex-col"
//           >
//             <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
//             <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
//               <div
//                 className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
//                 style={{ width: `${course.progress}%` }}
//               ></div>
//             </div>
//             <p className="text-sm text-gray-600">
//               {course.progress}% completed
//             </p>
//             <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl hover:opacity-90 transition">
//               Continue
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Recent Activity */}
//       <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
//       <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6">
//         <ul className="space-y-4">
//           {activities.map((activity) => (
//             <li key={activity.id} className="flex items-start space-x-3">
//               <div className="mt-1">{activity.icon}</div>
//               <div>
//                 <p className="text-gray-800">{activity.text}</p>
//                 <p className="text-sm text-gray-500">{activity.time}</p>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }





// "use client";
// import { useEffect, useState } from "react";
// import { auth, firebaseAuth, db } from "../../lib/firebase";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { useRouter } from "next/navigation";
// import { doc, getDoc, collection, getDocs } from "firebase/firestore";
// import {
//   BookOpen,
//   Activity,
//   Clock,
//   CheckCircle,
//   PlayCircle,
// } from "lucide-react";
// import { motion } from "framer-motion";

// export default function dashboard() {
//   const router = useRouter();
//   const [user, setUser] = useState(null);
//   const [role, setRole] = useState(null);
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Recent activity (for now hardcoded, but can also fetch from Firestore later)
//   const activities = [
//     {
//       id: 1,
//       text: "Completed Lesson 5 - Components in React",
//       time: "2h ago",
//       icon: <CheckCircle className="w-5 h-5 text-green-500" />,
//     },
//     {
//       id: 2,
//       text: "Started Advanced JavaScript course",
//       time: "1d ago",
//       icon: <PlayCircle className="w-5 h-5 text-blue-500" />,
//     },
//     {
//       id: 3,
//       text: "Completed Quiz on HTML & CSS",
//       time: "3d ago",
//       icon: <CheckCircle className="w-5 h-5 text-green-500" />,
//     },
//   ];

//   // 🔹 Auth + Role Fetch
//   useEffect(() => {
//     const unsub = firebaseAuth.onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         router.push("/auth/login");
//       } else {
//         setUser(u);

//         // fetch role
//         const ref = doc(db, "users", u.uid);
//         const snap = await getDoc(ref);
//         if (snap.exists()) {
//           setRole(snap.data().role || "user");
//         } else {
//           setRole("user");
//         }

//         // fetch enrolled courses for this user
//         const enrolledCoursesRef = collection(db, "students", u.uid, "courses");
//         const courseSnap = await getDocs(enrolledCoursesRef);
//         setCourses(
//           courseSnap.docs.map((doc) => ({
//             id: doc.id,
//             ...doc.data(),
//           }))
//         );
//         setLoading(false);
//       }
//     });
//     return () => unsub();
//   }, [router]);

//   if (!user || loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen text-gray-600">
//         Loading Dashboard...
//       </div>
//     );
//   }

//   // 🔹 Logout
// const handleLogout = async () => {
//   await signOut(auth);          // ✅ correct
//   router.push("/");
// };


//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-10">
//         <h1 className="text-3xl font-bold">Dashboard</h1>
//         <button
//           onClick={handleLogout}
//           className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
//         >
//           Log Out
//         </button>
//       </div>

//       {/* Profile (Centered at Top) */}
//       <motion.div
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="flex flex-col items-center text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white p-8 rounded-3xl shadow-xl w-fit mx-auto mb-12"
//       >
//         <img
//           src="/profile.jpg"
//           alt="Profile"
//           className="w-20 h-20 rounded-full border-4 border-white shadow-lg mb-4"
//         />
//         <h3 className="text-2xl font-bold">{user.email}</h3>
//         <p className="text-white/90">{user.name}</p>
//       </motion.div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <BookOpen className="w-8 h-8 text-blue-500" />
//           <div>
//             <h4 className="font-bold text-lg">{courses.length}</h4>
//             <p className="text-gray-600">Active Courses</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <Activity className="w-8 h-8 text-green-500" />
//           <div>
//             <h4 className="font-bold text-lg">78%</h4>
//             <p className="text-gray-600">Overall Progress</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <Clock className="w-8 h-8 text-purple-500" />
//           <div>
//             <h4 className="font-bold text-lg">12h</h4>
//             <p className="text-gray-600">Study Time</p>
//           </div>
//         </div>
//       </div>

//       {/* Courses */}
//       <h2 className="text-2xl font-bold mb-6">Your Courses</h2>
//       {courses.length === 0 ? (
//         <p className="text-gray-600">No courses enrolled yet.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
//           {courses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6 flex flex-col"
//             >
//               <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
//               <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
//                 <div
//                   className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
//                   style={{ width: `${course.progress || 0}%` }}
//                 ></div>
//               </div>
//               <p className="text-sm text-gray-600">
//                 {course.progress || 0}% completed
//               </p>
//               <button
//                 onClick={() => router.push(`/courses/${course.id}`)}
//                 className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl hover:opacity-90 transition"
//               >
//                 Continue
//               </button>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Recent Activity */}
//       <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
//       <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6">
//         <ul className="space-y-4">
//           {activities.map((activity) => (
//             <li key={activity.id} className="flex items-start space-x-3">
//               <div className="mt-1">{activity.icon}</div>
//               <div>
//                 <p className="text-gray-800">{activity.text}</p>
//                 <p className="text-sm text-gray-500">{activity.time}</p>
//               </div>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Admin Panel Access */}
//       {role === "admin" && (
//         <div className="mt-10 text-center">
//           <button
//             onClick={() => router.push("/Admin")}
//             className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-600 transition"
//           >
//             Go to Admin Panel
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


"use client";
import { useEffect, useState } from "react";
import { auth, db } from "../../lib/firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { BookOpen, Activity, Clock, User } from "lucide-react";
import { motion } from "framer-motion";
import CheckAuth from "../../lib/CheckAuth";


export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [courses, setCourses] = useState([]);
  const [displayName, setDisplayName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        router.push("/auth/login");
      } else {
        setUser(u);

        // fetch role from users collection
        const userRef = doc(db, "users", u.uid);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          setRole(userSnap.data().role || "user");
        } else {
          setRole("user");
        }

        // fetch student profile (name)
const studentRef = doc(db, "students", u.uid);
const studentSnap = await getDoc(studentRef);

if (studentSnap.exists()) {
  const studentData = studentSnap.data();
  console.log("Student data fetched:", studentData); // log full document

  if (studentData.name) {
    setDisplayName(studentData.name); // use the 'name' field
    console.log("Name found:", studentData.name);
  } else {
    setDisplayName(u.email); // fallback
    console.log("Name field missing, fallback to email");
  }
} else {
  setDisplayName(u.email); // fallback
  console.log("Student document not found, fallback to email");
}


        // fetch enrolled course IDs from subcollection
        const enrolledCoursesRef = collection(db, "students", u.uid, "courses");
        const courseSnap = await getDocs(enrolledCoursesRef);

        const enrolledCourseIds = courseSnap.docs.map((doc) => doc.id);

        // fetch course details from "courses" collection
        const courseData = await Promise.all(
          enrolledCourseIds.map(async (courseId) => {
            const courseRef = doc(db, "courses", courseId);
            const cSnap = await getDoc(courseRef);
            if (cSnap.exists()) {
              return { id: courseId, ...cSnap.data() };
            }
            return null;
          })
        );

        setCourses(courseData.filter((c) => c !== null));
        setLoading(false);
      }
    });
    return () => unsub();
  }, [router]);

  if (!user || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-600">
        Loading Dashboard...
      </div>
    );
  }

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <CheckAuth>
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
        >
          Log Out
        </button>
      </div>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white p-8 rounded-3xl shadow-xl w-fit mx-auto mb-12"
      >
        <div className="w-20 h-20 flex items-center justify-center rounded-full border-4 border-white shadow-lg mb-4 bg-white/20">
          <User className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-2xl font-bold">{displayName}</h3>
        <p className="text-sm opacity-80">{user.email}</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
          <BookOpen className="w-8 h-8 text-blue-500" />
          <div>
            <h4 className="font-bold text-lg">{courses.length}</h4>
            <p className="text-gray-600">Active Courses</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
          <Activity className="w-8 h-8 text-green-500" />
          <div>
            <h4 className="font-bold text-lg">78%</h4>
            <p className="text-gray-600">Overall Progress</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
          <Clock className="w-8 h-8 text-purple-500" />
          <div>
            <h4 className="font-bold text-lg">12h</h4>
            <p className="text-gray-600">Study Time</p>
          </div>
        </div>
      </div>

      {/* Courses */}
      <h2 className="text-2xl font-bold mb-6">Your Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {courses.map((courses) => (
            <div
              key={courses.id}
              className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6 flex flex-col"
            >
              <h3 className="text-lg font-semibold mb-2">{courses.title}</h3>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                  style={{ width: `${courses.progress || 0}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600">
                {courses.progress || 0}% completed
              </p>
              <button
                onClick={() => router.push(`/courses/${courses.id}`)}
                className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl hover:opacity-90 transition"
              >
                Continue
              </button>
            </div>
          ))}
        </div>
      

      {/* Admin Panel Access */}
      {role === "admin" && (
        <div className="mt-10 text-center">
          <button
            onClick={() => router.push("/Admin")}
            className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-600 transition"
          >
            Go to Admin Panel
          </button>
        </div>
      )}
    </div>
    </CheckAuth>
  );
}






// "use client";
// import { useEffect, useState } from "react";
// import { auth, db } from "../../lib/firebase";
// import { signOut, onAuthStateChanged } from "firebase/auth";
// import { useRouter } from "next/navigation";
// import { doc, getDoc, collection, getDocs } from "firebase/firestore";
// import { BookOpen, Activity, Clock, User } from "lucide-react"; // ✅ Added User icon
// import { motion } from "framer-motion";

// export default function Dashboard() {
//   const router = useRouter();
//   const [user, setUser] = useState(null);
//   const [role, setRole] = useState(null);
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 🔹 Auth + Role Fetch
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, async (u) => {
//       if (!u) {
//         router.push("/auth/login");
//       } else {
//         setUser(u);

//         // fetch role
//         const ref = doc(db, "users", u.uid);
//         const snap = await getDoc(ref);
//         if (snap.exists()) {
//           setRole(snap.data().role || "user");
//         } else {
//           setRole("user");
//         }

//         // fetch enrolled courses for this user
//         const enrolledCoursesRef = collection(db, "students", u.uid, "courses");
//         const courseSnap = await getDocs(enrolledCoursesRef);
//         setCourses(
//           courseSnap.docs.map((doc) => ({
//             id: doc.id,
//             ...doc.data(),
//           }))
//         );
//         setLoading(false);
//       }
//     });
//     return () => unsub();
//   }, [router]);

//   if (!user || loading) {
//     return (
//       <div className="flex justify-center items-center min-h-screen text-gray-600">
//         Loading Dashboard...
//       </div>
//     );
//   }

//   // 🔹 Logout
//   const handleLogout = async () => {
//     await signOut(auth);
//     router.push("/");
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-10">
//         <h1 className="text-3xl font-bold">Dashboard</h1>
//         <button
//           onClick={handleLogout}
//           className="px-4 py-2 rounded-xl border hover:bg-gray-100 transition"
//         >
//           Log Out
//         </button>
//       </div>

//       {/* Profile (Fixed User Icon) */}
//       <motion.div
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="flex flex-col items-center text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white p-8 rounded-3xl shadow-xl w-fit mx-auto mb-12"
//       >
//         <div className="w-20 h-20 flex items-center justify-center rounded-full border-4 border-white shadow-lg mb-4 bg-white/20">
//           <User className="w-10 h-10 text-white" /> {/* ✅ Fixed user icon */}
//         </div>
//         <h3 className="text-2xl font-bold">{user.email}</h3>
//       </motion.div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <BookOpen className="w-8 h-8 text-blue-500" />
//           <div>
//             <h4 className="font-bold text-lg">{courses.length}</h4>
//             <p className="text-gray-600">Active Courses</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <Activity className="w-8 h-8 text-green-500" />
//           <div>
//             <h4 className="font-bold text-lg">78%</h4>
//             <p className="text-gray-600">Overall Progress</p>
//           </div>
//         </div>

//         <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
//           <Clock className="w-8 h-8 text-purple-500" />
//           <div>
//             <h4 className="font-bold text-lg">12h</h4>
//             <p className="text-gray-600">Study Time</p>
//           </div>
//         </div>
//       </div>

//       {/* Courses */}
//       <h2 className="text-2xl font-bold mb-6">Your Courses</h2>
//       {courses.length === 0 ? (
//         <p className="text-gray-600">No courses enrolled yet.</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
//           {courses.map((course) => (
//             <div
//               key={course.id}
//               className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6 flex flex-col"
//             >
//               <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
//               <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
//                 <div
//                   className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
//                   style={{ width: `${course.progress || 0}%` }}
//                 ></div>
//               </div>
//               <p className="text-sm text-gray-600">
//                 {course.progress || 0}% completed
//               </p>
//               <button
//                 onClick={() => router.push(`/courses/${course.id}`)}
//                 className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl hover:opacity-90 transition"
//               >
//                 Continue
//               </button>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Admin Panel Access */}
//       {role === "admin" && (
//         <div className="mt-10 text-center">
//           <button
//             onClick={() => router.push("/Admin")}
//             className="bg-red-500 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-600 transition"
//           >
//             Go to Admin Panel
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
