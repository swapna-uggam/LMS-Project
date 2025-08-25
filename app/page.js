
// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid"; // for password toggle

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const router = useRouter();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     const passRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
//     if (passRegex.test(password)) {
//       router.push("/dashboard");
//     } else {
//       alert("Password must be 8+ chars, include 1 uppercase and 1 number.");
//     }
//   };

//   return (
//     <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 p-4">
//       {/* Card */}
//       <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        
//         {/* Left image */}
//         <div className="hidden md:flex w-1/2 items-center justify-center bg-gray-100">
//           <img
//             src="/Lmsimg.jpg"
//             alt="Login"
//             className="w-3/4 rounded-xl shadow-md"
//           />
//         </div>

//         {/* Right form */}
//         <div className="flex flex-col w-full md:w-1/2 justify-center items-center p-8">
//           <h1 className="text-4xl font-extrabold mb-6 text-gray-800">Welcome Back</h1>
//           <p className="text-gray-500 mb-8 text-center">
//             Login to access your dashboard and continue learning.
//           </p>

//           <form onSubmit={handleLogin} className="w-full space-y-5">
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />

//             {/* Password with toggle */}
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Password"
//                 className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <button
//                 type="button"
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? (
//                   <EyeSlashIcon className="w-5 h-5" />
//                 ) : (
//                   <EyeIcon className="w-5 h-5" />
//                 )}
//               </button>
//             </div>

//             <button
//               className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition"
//             >
//               Login
//             </button>
//           </form>

//           <p className="text-gray-500 mt-6 text-sm">
//             Don’t have an account?{" "}
//             <a href="/register" className="text-blue-600 hover:underline">
//               Sign Up
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid"; // for password toggle

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // password rule: min 8 chars, 1 uppercase, 1 number, 1 special char
    const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).{8,}$/;
    if (passRegex.test(password)) {
      router.push("/main");
    } else {
      alert("Password must be at least 8 chars, include 1 uppercase, 1 number, and 1 special character.");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 p-4">
      {/* Card */}
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Left image */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gray-100">
          <img
            src="/Lmsimg.jpg"
            alt="Login"
            className="w-3/4 rounded-xl shadow-md"
          />
        </div>

        {/* Right form */}
        <div className="flex flex-col w-full md:w-1/2 justify-center items-center p-8">
          <h1 className="text-4xl font-extrabold mb-6 text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 mb-8 text-center">
            Login to access your dashboard and continue learning.
          </p>

          <form onSubmit={handleLogin} className="w-full space-y-5">
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* Password with toggle */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
              </button>
            </div>

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition"
            >
              Login
            </button>
          </form>

          {/* Forgot password instead of sign up */}
          <p className="text-gray-500 mt-6 text-sm">
            <a href="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}



