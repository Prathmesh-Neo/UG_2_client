// import { useState } from "react";
// import axiosInstance from '../api/axiosInstance'
// import { toast } from 'react-toastify'
// import { useNavigate } from "react-router-dom";
// const Register = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     role: "user"
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axiosInstance.post("/auth/register", formData);
//       toast.success(res.data.message || "Registered successfully");
//        setTimeout(() => {
//         navigate("/login");
//       }, 3000);
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Error")
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

//       <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">

//         <h2 className="text-2xl font-bold text-center mb-6">
//           Create Account
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Username */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">
//               Username
//             </label>

//             <input
//               type="text"
//               name="username"
//               required
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">
//               Email
//             </label>

//             <input
//               type="email"
//               name="email"
//               required
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">
//               Password
//             </label>

//             <input
//               type="password"
//               name="password"
//               required
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
//             />
//           </div>

//           {/* Role */}
//           <div>
//             <label className="block mb-1 text-sm font-medium">
//               Role
//             </label>

//             <select
//               name="role"
//               onChange={handleChange}
//               className="w-full border rounded px-3 py-2"
//             >
//               <option value="user">User</option>
//               <option value="admin">Admin</option>
//             </select>
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//           >
//             Register
//           </button>

//         </form>

//       </div>

//     </div>
//   );
// };

// export default Register;


import { useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  const [errors, setErrors] = useState({}); // 🔥 error state

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // clear error on typing
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Minimum 3 characters required";
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
    }
    if (!formData.role) {
      newErrors.role = "Role is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const res = await axiosInstance.post("/auth/register", formData);
      toast.success(res.data.message || "Registered successfully");
      setTimeout(() => {
        navigate("/login");
      }, 3000);

    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-2">

          {/* Username */}
          <div>
            <label className="block text-sm font-medium">
              Username
            </label>
            <input
              type="text"
              name="username"
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            <p className="text-red-500 text-sm min-h-3 transition-all duration-200">
              {errors.username || ""}
            </p>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
            <p className="text-red-500 text-sm min-h-1 transition-all duration-200">
              {errors.email || ""}
            </p>
          </div>

          {/* Password */}
          <div>
            <label className="block  text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            />
             <p className="text-red-500 text-sm min-h-3 transition-all duration-200">
              {errors.password || ""}
            </p>
          </div>

          {/* Role */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Role
            </label>
            <select
              name="role"
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm">
                {errors.role}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Register
          </button>

        </form>
      </div>
    </div>
  );
};

export default Register;