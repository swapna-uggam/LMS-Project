// "use client";
// import { motion } from "framer-motion";
// import Link from "next/link";

// export default function Hero({ name, coursesCompleted = 12, achievements = 35 }) {
//   return (
//     <motion.section
//       className="relative text-center py-20 px-4 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 overflow-hidden"
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8 }}
//     >
//       {/* Greeting */}
//       <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
//         Welcome back, {name} 👋
//       </h2>
//       <p className="text-lg md:text-xl text-gray-600 mb-8">
//         Continue your learning journey below
//       </p>

//       {/* Call-to-action buttons */}
//       <div className="flex flex-col md:flex-row justify-center gap-4 mb-10">
//         <Link href="/courses">
//         <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">
//           Go to Courses
//         </button>
//         </Link>
//         <Link href="/dashboard">
//         <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition">
//           View Progress
//         </button>
//         </Link>
//       </div>
//       {/* User Stats */}
//       <motion.div
//         className="flex justify-center gap-12 md:gap-20"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.3 }}
//       >
//         <div className="text-center">
//           <p className="text-3xl md:text-4xl font-bold text-gray-900">{coursesCompleted}</p>
//           <p className="text-gray-500 mt-1">Completed Courses</p>
//         </div>
//         <div className="text-center">
//           <p className="text-3xl md:text-4xl font-bold text-gray-900">{achievements}</p>
//           <p className="text-gray-500 mt-1">Achievements</p>
//         </div>
//       </motion.div>
//       {/* Optional floating decorative shapes */}
//       <div className="absolute top-0 left-0 w-40 h-40 bg-blue-200 rounded-full opacity-30 -z-10 blur-3xl"></div>
//       <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-300 rounded-full opacity-20 -z-10 blur-3xl"></div>
//     </motion.section>
    
//   );
// }



"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import CheckAuth from "../../lib/CheckAuth";

export default function Hero({ name, coursesCompleted = 12, achievements = 35 }) {
  return (
    <CheckAuth>
    <motion.section
      className="relative text-center py-24 px-6 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden min-h-[80vh] flex flex-col justify-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_50%)]"></div>
      
      {/* Main content container */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-light mb-3 text-slate-800 tracking-tight">
            Welcome back,👋
          </h1>
          <h2 className="text-5xl md:text-6xl font-semibold mb-6 text-blue-600 tracking-tight">
            {name}
          </h2>
        </motion.div>

        <motion.p
          className="text-lg md:text-xl text-slate-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Continue your learning journey and unlock new possibilities
        </motion.p>

        {/* Call-to-action buttons */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Link href="/courses">
            <motion.button
              className="bg-blue-900 text-white px-8 py-4 rounded-xl font-medium shadow-lg shadow-blue-600/25 hover:bg-blue-700 hover:shadow-blue-700/30 transition-all duration-300 transform hover:-translate-y-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Courses
            </motion.button>
          </Link>
          <Link href="/dashboard">
            <motion.button
              className="border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-medium hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 backdrop-blur-sm"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Dashboard
            </motion.button>
          </Link>
        </motion.div>

        {/* User Stats */}
        <motion.div
          className="flex justify-center divide-x divide-slate-200"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="text-center px-8 md:px-12">
            <motion.p
              className="text-4xl md:text-5xl font-bold text-slate-800 mb-2"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 200 }}
            >
              {coursesCompleted}
            </motion.p>
            <p className="text-slate-500 font-medium text-sm uppercase tracking-wide">
              Completed Courses
            </p>
          </div>
          <div className="text-center px-8 md:px-12">
            <motion.p
              className="text-4xl md:text-5xl font-bold text-slate-800 mb-2"
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5, type: "spring", stiffness: 200 }}
            >
              {achievements}
            </motion.p>
            <p className="text-slate-500 font-medium text-sm uppercase tracking-wide">
              Achievements
            </p>
          </div>
        </motion.div>
      </div>

      {/* Refined floating decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-10 blur-2xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-8 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-6 blur-xl animate-pulse" style={{ animationDelay: '4s' }}></div>
    </motion.section>
    </CheckAuth>
  );
}
