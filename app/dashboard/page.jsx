// export default function Dashboard() {
//   const user = {
//     name: "John Doe",
//     profilePic: "/profile.png",
//   };

//   return (
//     <div>
      
//       <div className="flex flex-col items-center space-y-8">
//         {/* Profile */}
//         <div className="flex items-center space-x-4 bg-white p-6 rounded-2xl shadow-lg">
//           <img src={user.profilePic} alt="Profile" className="w-16 h-16 rounded-full border" />
//           <div>
//             <h3 className="text-xl font-bold">{user.name}</h3>
//             <p className="text-gray-600">Enrolled in Web Development</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// "use client";

// import {
//   BookOpen,
//   Activity,
//   Clock,
//   CheckCircle,
//   PlayCircle,
// } from "lucide-react";
// import { motion } from "framer-motion"; // ✅ Correct import for Next.js App Router

// export default function dashboard() {
//   const user = {
//     name: "John Doe",
//     profilePic: "/profile.png", // place in /public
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
//     // here you could also clear auth/session if you’re using one
//     router.push("/main"); // redirect to homepage
//   };
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-8">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-10">
//         <h1 className="text-3xl font-bold">Dashboard</h1>
//         <button
//           onClick={handleLogout} // ✅ Logout click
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
//         <p className="text-white/90">Enrolled CRT</p>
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



"use client";

import {
  BookOpen,
  Activity,
  Clock,
  CheckCircle,
  PlayCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation"; // ✅ Import useRouter

// ✅ Capitalized component name
export default function dashboard() {
  const router = useRouter(); // ✅ Define router

  const user = {
    name: "John Doe",
    profilePic: "/profile.jpg", // place in /public
  };

  const courses = [
    { id: 1, title: "Python for Beginners", progress: 65 },
    { id: 2, title: "Advanced JavaScript", progress: 40 },
    { id: 3, title: "UI/UX Design Basics", progress: 85 },
  ];

  const activities = [
    {
      id: 1,
      text: "Completed Lesson 5 - Components in React",
      time: "2h ago",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
    },
    {
      id: 2,
      text: "Started Advanced JavaScript course",
      time: "1d ago",
      icon: <PlayCircle className="w-5 h-5 text-blue-500" />,
    },
    {
      id: 3,
      text: "Completed Quiz on HTML & CSS",
      time: "3d ago",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />,
    },
  ];

  // ✅ Logout handler
  const handleLogout = () => {
    router.push("/"); // change to "/" if your home is at root
  };

  return (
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

      {/* Profile (Centered at Top) */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white p-8 rounded-3xl shadow-xl w-fit mx-auto mb-12"
      >
        <img
          src={user.profilePic}
          alt="Profile"
          className="w-20 h-20 rounded-full border-4 border-white shadow-lg mb-4"
        />
        <h3 className="text-2xl font-bold">{user.name}</h3>
        {/* <p className="text-white/90">Enrolled CRT</p> */}
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-md">
          <BookOpen className="w-8 h-8 text-blue-500" />
          <div>
            <h4 className="font-bold text-lg">3</h4>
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
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6 flex flex-col"
          >
            <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                style={{ width: `${course.progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">
              {course.progress}% completed
            </p>
            <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-xl hover:opacity-90 transition">
              Continue
            </button>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-md p-6">
        <ul className="space-y-4">
          {activities.map((activity) => (
            <li key={activity.id} className="flex items-start space-x-3">
              <div className="mt-1">{activity.icon}</div>
              <div>
                <p className="text-gray-800">{activity.text}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
