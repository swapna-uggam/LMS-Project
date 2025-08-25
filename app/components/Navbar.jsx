// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   UserCircleIcon,
//   PencilSquareIcon,
//   TrophyIcon,
//   HomeIcon,
//   AcademicCapIcon,
//   CodeBracketIcon,
//   ClipboardDocumentCheckIcon,
// } from "@heroicons/react/24/solid";

// export default function Navbar({ userEmail = "student@example.com" }) {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center sticky top-0 z-50">
//       {/* Left: Logo + Title */}
//       <div className="flex items-center space-x-3">
//         <img src="/logo.png" alt="Logo" className="h-10 w-10 rounded-full" />
//         <h1 className="text-xl font-bold text-blue-600 tracking-wide">
//           VAWE INSTITUTES
//         </h1>
//       </div>

//       {/* Desktop Nav */}
//       <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
//         <li>
//           <Link href="/" className="flex items-center space-x-1 hover:text-blue-600 transition">
//             <HomeIcon className="w-5 h-5" /> <span>Home</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/dashboard" className="flex items-center space-x-1 hover:text-blue-600 transition">
//             <AcademicCapIcon className="w-5 h-5" /> <span>Dashboard</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/courses" className="flex items-center space-x-1 hover:text-blue-600 transition">
//             <ClipboardDocumentCheckIcon className="w-5 h-5" /> <span>Courses</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/compiler" className="flex items-center space-x-1 hover:text-blue-600 transition">
//             <CodeBracketIcon className="w-5 h-5" /> <span>Compiler</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/practice" className="flex items-center space-x-1 hover:text-blue-600 transition">
//             <TrophyIcon className="w-5 h-5" /> <span>Practice</span>
//           </Link>
//         </li>
//       </ul>

//       {/* Mobile Menu Button */}
//       <button
//         className="md:hidden p-2 rounded-lg hover:bg-gray-100"
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         {menuOpen ? (
//           <XMarkIcon className="w-7 h-7 text-gray-700" />
//         ) : (
//           <Bars3Icon className="w-7 h-7 text-gray-700" />
//         )}
//       </button>

//       {/* Mobile Dropdown Menu */}
//       {menuOpen && (
//         <div className="absolute top-16 right-4 bg-white shadow-xl rounded-xl w-64 p-4 border animate-fade-in">
//           {/* User Info */}
//           <div className="flex items-center space-x-3 mb-4 border-b pb-3">
//             <UserCircleIcon className="w-10 h-10 text-blue-600" />
//             <div>
//               <p className="font-semibold text-gray-800">{userEmail}</p>
//               <button className="flex items-center text-sm text-blue-600 hover:underline">
//                 <PencilSquareIcon className="w-4 h-4 mr-1" />
//                 Edit Profile
//               </button>
//             </div>
//           </div>

//           {/* Links */}
//           <ul className="space-y-3 text-gray-700 font-medium">
//             <li>
//               <Link href="/" className="flex items-center space-x-2 hover:text-blue-600 transition">
//                 <HomeIcon className="w-5 h-5" /> <span>Home</span>
//               </Link>
//             </li>
//             <li>
//               <Link href="/dashboard" className="flex items-center space-x-2 hover:text-blue-600 transition">
//                 <AcademicCapIcon className="w-5 h-5" /> <span>Dashboard</span>
//               </Link>
//             </li>
//             <li>
//               <Link href="/courses" className="flex items-center space-x-2 hover:text-blue-600 transition">
//                 <ClipboardDocumentCheckIcon className="w-5 h-5" /> <span>Courses</span>
//               </Link>
//             </li>
//             <li>
//               <Link href="/compiler" className="flex items-center space-x-2 hover:text-blue-600 transition">
//                 <CodeBracketIcon className="w-5 h-5" /> <span>Compiler</span>
//               </Link>
//             </li>
//             <li>
//               <Link href="/practice" className="flex items-center space-x-2 hover:text-blue-600 transition">
//                 <TrophyIcon className="w-5 h-5" /> <span>Practice</span>
//               </Link>
//             </li>
//           </ul>
//         </div>
//       )}
//     </nav>
//   );
// }




// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   UserCircleIcon,
//   Cog6ToothIcon,
//   TrophyIcon,
//   PencilSquareIcon,
//   CameraIcon,
//   HomeIcon,
//   RectangleStackIcon,
//   BookOpenIcon,
//   CommandLineIcon,
//   PuzzlePieceIcon,
// } from "@heroicons/react/24/solid";

// export default function Navbar({
//   userEmail = "student@example.com",
//   userName = "John Doe",
// }) {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [profilePic, setProfilePic] = useState(null);

//   // Handle profile pic upload
//   const handlePicUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setProfilePic(reader.result); // Base64 preview
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   return (
//     <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center sticky top-0 z-50">
//       {/* Left Section: Dropdown + Logo */}
//       <div className="flex items-center space-x-4">
//         {/* Profile Menu Toggle */}
//         <div className="relative">
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="p-2 rounded-full hover:bg-gray-100"
//           >
//             {menuOpen ? (
//               <XMarkIcon className="w-7 h-7 text-gray-700" />
//             ) : (
//               <Bars3Icon className="w-7 h-7 text-gray-700" />
//             )}
//           </button>

//           {/* Dropdown Menu */}
//           {menuOpen && (
//             <div className="absolute left-0 mt-3 bg-white shadow-xl rounded-xl w-72 p-5 border animate-fade-in">
//               {/* Profile Section */}
//               <div className="flex flex-col items-center mb-4 border-b pb-4">
//                 <div className="relative">
//                   {profilePic ? (
//                     <img
//                       src={profilePic}
//                       alt="Profile"
//                       className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
//                     />
//                   ) : (
//                     <UserCircleIcon className="w-16 h-16 text-blue-600" />
//                   )}

//                   {/* Hidden input for file upload */}
//                   <input
//                     type="file"
//                     accept="image/*"
//                     id="profileUpload"
//                     className="hidden"
//                     onChange={handlePicUpload}
//                   />

//                   {/* Add/change pic button */}
//                   <label
//                     htmlFor="profileUpload"
//                     className="absolute bottom-0 right-0 bg-blue-600 text-white p-1 rounded-full hover:bg-blue-700 cursor-pointer"
//                   >
//                     <CameraIcon className="w-4 h-4" />
//                   </label>
//                 </div>

//                 <p className="mt-2 font-semibold text-gray-900">{userName}</p>
//                 <p className="text-sm text-gray-600">{userEmail}</p>
//                 <button className="mt-2 flex items-center space-x-1 text-blue-600 hover:underline text-sm">
//                   <PencilSquareIcon className="w-4 h-4" />
//                   <span>Edit Profile</span>
//                 </button>
//               </div>

//               {/* Menu Options */}
//               <ul className="space-y-3 text-gray-700 font-medium">
//                 <li className="flex items-center space-x-2 hover:text-blue-600 transition cursor-pointer">
//                   <TrophyIcon className="w-5 h-5" />
//                   <span>Achievements</span>
//                 </li>
//                 <li className="flex items-center space-x-2 hover:text-blue-600 transition cursor-pointer">
//                   <Cog6ToothIcon className="w-5 h-5" />
//                   <span>Settings</span>
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>

//         {/* Logo + Title */}
//         <div className="flex items-center space-x-2">
//           <img src="/logo.png" alt="Logo" className="h-10 w-10 rounded-full" />
//           <h1 className="text-xl font-bold text-blue-600 tracking-wide">
//             VAWE INSTITUTES
//           </h1>
//         </div>
//       </div>

//       {/* Right Section: Navigation Links with Icons */}
//       <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
//         <li>
//           <Link href="/" className="flex items-center space-x-1 hover:text-blue-600">
//             <HomeIcon className="w-5 h-5" />
//             <span>Home</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/dashboard" className="flex items-center space-x-1 hover:text-blue-600">
//             <RectangleStackIcon className="w-5 h-5" />
//             <span>Dashboard</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/courses" className="flex items-center space-x-1 hover:text-blue-600">
//             <BookOpenIcon className="w-5 h-5" />
//             <span>Courses</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/compiler" className="flex items-center space-x-1 hover:text-blue-600">
//             <CommandLineIcon className="w-5 h-5" />
//             <span>Compiler</span>
//           </Link>
//         </li>
//         <li>
//           <Link href="/practice" className="flex items-center space-x-1 hover:text-blue-600">
//             <PuzzlePieceIcon className="w-5 h-5" />
//             <span>Practice</span>
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }




"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Bars3Icon,
  XMarkIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  TrophyIcon,
  PencilSquareIcon,
  CameraIcon,
  HomeIcon,
  RectangleStackIcon,
  BookOpenIcon,
  CommandLineIcon,
  PuzzlePieceIcon,
} from "@heroicons/react/24/solid";

export default function Navbar({
  userEmail = "student@example.com",
  userName = "John Doe",
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profilePic, setProfilePic] = useState(null);

  // Handle profile pic upload
  const handlePicUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result); // Base64 preview
      };
      reader.readAsDataURL(file);
    }
  };
  // ✅ Logout handler
  const handleLogout = () => {
    router.push("/"); // change to "/" if your home is at root
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-lg px-6 py-3 flex justify-between items-center">
      {/* Left Section: Dropdown + Logo */}
      <div className="flex items-center space-x-4">
        {/* Profile Menu Toggle */}
        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-full hover:bg-white/10"
          >
            {menuOpen ? (
              <XMarkIcon className="w-7 h-7 text-white" />
            ) : (
              <Bars3Icon className="w-7 h-7 text-white" />
            )}
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute left-0 mt-3 bg-white shadow-xl rounded-xl w-72 p-5 border animate-fade-in">
              {/* Profile Section */}
              <div className="flex flex-col items-center mb-4 border-b pb-4">
                <div className="relative">
                  {profilePic ? (
                    <img
                      src={profilePic}
                      alt="Profile"
                      className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
                    />
                  ) : (
                    <UserCircleIcon className="w-16 h-16 text-blue-600" />
                  )}

                  {/* Hidden input for file upload */}
                  <input
                    type="file"
                    accept="image/*"
                    id="profileUpload"
                    className="hidden"
                    onChange={handlePicUpload}
                  />

                  {/* Add/change pic button */}
                  <label
                    htmlFor="profileUpload"
                    className="absolute bottom-0 right-0 bg-gray-600 text-white p-1 rounded-full hover:bg-blue-700 cursor-pointer"
                  >
                    <CameraIcon className="w-4 h-4" />
                  </label>
                </div>

                <p className="mt-2 font-semibold text-gray-900">{userName}</p>
                <p className="text-sm text-gray-600">{userEmail}</p>
                <button className="mt-2 flex items-center space-x-1 text-green-600 hover:underline text-sm">
                  <PencilSquareIcon className="w-4 h-4" />
                  <span>Edit Profile</span>
                  </button>
                  <button
                   onClick={handleLogout}
                  className="px-4 py-2 rounded-xl border bg-pink-500 transition"
                  >
                  Log Out
                </button>
              </div>

              {/* Menu Options */}
              <ul className="space-y-3 text-gray-700 font-medium">
                <li className="flex items-center space-x-2 hover:text-blue-600 transition cursor-pointer">
                  <TrophyIcon className="w-5 h-5" />
                  <span>Achievements</span>
                </li>
                <li className="flex items-center space-x-2 hover:text-blue-600 transition cursor-pointer">
                  <Cog6ToothIcon className="w-5 h-5" />
                  <span>Settings</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Logo + Title */}
        <div className="flex items-center space-x-2">
          <img src="logo1.png" alt="Logo" className="h-10 w-10 rounded-full" />
          <h1 className="text-xl font-bold tracking-wide">
            VAWE INSTITUTES
          </h1>
        </div>
      </div>

      {/* Right Section: Navigation Links with Icons */}
      <ul className="hidden md:flex space-x-6 font-medium">
        <li>
          <Link
            href="../main"
            className="flex items-center space-x-1 hover:text-yellow-300 transition"
          >
            <HomeIcon className="w-5 h-5" />
            <span>Home</span>
          </Link>
        </li>
        <li>
          <Link
            href="dashboard"
            className="flex items-center space-x-1 hover:text-yellow-300 transition"
          >
            <RectangleStackIcon className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
        </li>
        <li>
          <Link
            href="courses"
            className="flex items-center space-x-1 hover:text-yellow-300 transition"
          >
            <BookOpenIcon className="w-5 h-5" />
            <span>Courses</span>
          </Link>
        </li>
        <li>
          <Link
            href="/compiler"
            className="flex items-center space-x-1 hover:text-yellow-300 transition"
          >
            <CommandLineIcon className="w-5 h-5" />
            <span>Compiler</span>
          </Link>
        </li>
        <li>
          <Link
            href="/practice"
            className="flex items-center space-x-1 hover:text-yellow-300 transition"
          >
            <PuzzlePieceIcon className="w-5 h-5" />
            <span>Practice</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
