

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
//     // password rule: min 8 chars, 1 uppercase, 1 number, 1 special char
//     const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).{8,}$/;
//     if (passRegex.test(password)) {
//       router.push("/main");
//     } else {
//       alert("Password must be at least 8 chars, include 1 uppercase, 1 number, and 1 special character.");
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

//           {/* Forgot password instead of sign up */}
//           <p className="text-gray-500 mt-6 text-sm">
//             <a href="/forgot-password" className="text-blue-600 hover:underline">
//               Forgot Password?
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }



// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth } from "/lib/firebase"; // Make sure your Firebase auth is exported from this file

// export default function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const router = useRouter();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     // Optional: password validation
//     const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).{8,}$/;
//     if (!passRegex.test(password)) {
//       alert(
//         "Password must be at least 8 chars, include 1 uppercase, 1 number, and 1 special character."
//       );
//       return;
//     }

//     try {
//       await signInWithEmailAndPassword(auth, email, password);
//       router.push("/main"); // redirect on success
//     } catch (error) {
//       alert(error.message || "Login failed. Please check your credentials.");
//     }
//   };

//   return (
//     <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 p-4">
//       <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
//         <div className="hidden md:flex w-1/2 items-center justify-center bg-gray-100">
//           <img
//             src="/Lmsimg.jpg"
//             alt="Login"
//             className="w-3/4 rounded-xl shadow-md"
//           />
//         </div>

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
//                 {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
//               </button>
//             </div>

//             <button
//               className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition"
//             >
//               Login
//             </button>
//           </form>

//           <p className="text-gray-500 mt-6 text-sm">
//             <a href="/forgot-password" className="text-blue-600 hover:underline">
//               Forgot Password?
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }




// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { auth, db } from "../lib/firebase";
// import { signInWithEmailAndPassword, updatePassword } from "firebase/auth";
// import { doc, getDoc, updateDoc, query, where, collection, getDocs } from "firebase/firestore";
// import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";

// export default function LoginPage() {
//   const router = useRouter();

//   // States
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const [firstLogin, setFirstLogin] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);

//   const [newPassword, setNewPassword] = useState("");
//   const [showNewPassword, setShowNewPassword] = useState(false);

//   // ---------------- LOGIN ----------------
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       // Login
//       const userCredential = await signInWithEmailAndPassword(auth, email, password);
//       const user = userCredential.user;

//       // Fetch Firestore user document
//       const docRef = doc(db, "students", user.uid); // collection name: "students"
//       const docSnap = await getDoc(docRef);

//       if (!docSnap.exists()) {
//         alert("Student data not found.");
//         return;
//       }

//       const userData = docSnap.data();

//       if (userData.mustChangePassword) {
//         // First-time login → show change password form
//         setFirstLogin(true);
//         setCurrentUser(user);
//       } else {
//         // Normal login → redirect to main page
//         router.push("/main");
//       }
//     } catch (err) {
//       alert(err.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- CHANGE PASSWORD ----------------
//   const handleChangePassword = async (e) => {
//     e.preventDefault();
//     if (!currentUser) return;

//     // Password validation
//     const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+[\]{};':"\\|,.<>/?]).{8,}$/;
//     if (!passRegex.test(newPassword)) {
//       alert(
//         "Password must be at least 8 chars, include 1 uppercase, 1 number, and 1 special char."
//       );
//       return;
//     }

//     try {
//       setLoading(true);

//       // Update Firebase Auth password
//       await updatePassword(currentUser, newPassword);

//       // Update Firestore field
//       const docRef = doc(db, "students", currentUser.uid);
//       await updateDoc(docRef, { mustChangePassword: false });

//       alert("Password changed successfully! Please login with your new password.");
//       router.push("/"); // redirect to login page
//     } catch (err) {
//       alert(err.message || "Password change failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ---------------- RENDER ----------------
//   return (
//     <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 p-4">
//       <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
//         <div className="hidden md:flex w-1/2 items-center justify-center bg-gray-100">
//           <img src="/Lmsimg.jpg" alt="Login" className="w-3/4 rounded-xl shadow-md" />
//         </div>

//         <div className="flex flex-col w-full md:w-1/2 justify-center items-center p-8">
//           {!firstLogin ? (
//             <>
//               <h1 className="text-4xl font-extrabold mb-6 text-gray-800">Welcome Back</h1>
//               <p className="text-gray-500 mb-8 text-center">
//                 Login with your student credentials.
//               </p>

//               <form onSubmit={handleLogin} className="w-full space-y-5">
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                 />

//                 <div className="relative">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     placeholder="Password"
//                     className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
//                   </button>
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition"
//                 >
//                   {loading ? "Logging in..." : "Login"}
//                 </button>
//               </form>
//             </>
//           ) : (
//             <>
//               <h1 className="text-4xl font-extrabold mb-6 text-gray-800">Change Password</h1>
//               <p className="text-gray-500 mb-8 text-center">
//                 Set a new password for your first login.
//               </p>

//               <form onSubmit={handleChangePassword} className="w-full space-y-5">
//                 <div className="relative">
//                   <input
//                     type={showNewPassword ? "text" : "password"}
//                     placeholder="New Password"
//                     className="w-full border border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 rounded-lg p-3 outline-none transition"
//                     value={newPassword}
//                     onChange={(e) => setNewPassword(e.target.value)}
//                     required
//                   />
//                   <button
//                     type="button"
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                     onClick={() => setShowNewPassword(!showNewPassword)}
//                   >
//                     {showNewPassword ? <EyeSlashIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
//                   </button>
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-green-700 hover:shadow-lg transition"
//                 >
//                   {loading ? "Updating..." : "Update Password"}
//                 </button>
//               </form>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "../lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";

export default function LoginPage() {
  const router = useRouter();

  // States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // ---------------- LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // ✅ Try login with Firebase Authentication
      await signInWithEmailAndPassword(auth, email, password);

      // ✅ Success → redirect
      router.push("/main");
    } catch (err) {
      if (err.code === "auth/user-not-found") {
        alert("❌ You don't have institute credentials.");
      } else if (err.code === "auth/wrong-password") {
        alert("❌ Incorrect password.");
      } else {
        alert(err.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  // ---------------- RENDER ----------------
  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 p-4">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gray-100">
          <img src="/Lmsimg.jpg" alt="Login" className="w-3/4 rounded-xl shadow-md" />
        </div>

        <div className="flex flex-col w-full md:w-1/2 justify-center items-center p-8">
          <>
            <h1 className="text-4xl font-extrabold mb-6 text-gray-800">Welcome Back</h1>
            <p className="text-gray-500 mb-8 text-center">
              Login with your student credentials.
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
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </>
        </div>
      </div>
    </div>
  );
}
