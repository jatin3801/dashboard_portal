// import React, { useState } from "react";
// import {
//   TextField,
//   Button,
//   Typography,
//   IconButton,
//   InputAdornment,
// } from "@mui/material";
// import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
// import "../styles/Login.css";
// import { useLoginMutation } from "../services/authService";
// import { useUserStore } from "../../../store/use-user-store";

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("info@complereinfosystem.com");
//   const [password, setPassword] = useState("Complere@123");
//   const loginMutation = useLoginMutation();
//   const handleClickShowPassword = () => setShowPassword((prev) => !prev);

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await loginMutation.mutateAsync({ email, password });
//     } catch (error) {}
//     // }
//   };

//   return (
//     <div className="main-cont">
//       <div className="login-box">
//         <Typography variant="h4" gutterBottom>
//           Welcome back!
//         </Typography>
//         <Typography variant="body1" gutterBottom>
//           Simplify your chatbot log management.
//         </Typography>
//         <form noValidate autoComplete="off" onSubmit={handleLogin}>
//           <div className={`text-field ${false ? "text-field-error" : ""}`}>
//             <TextField
//               type="email"
//               variant="outlined"
//               placeholder="Email..."
//               fullWidth
//               required
//               value={email}
//               disabled={loginMutation.isPending}
//               onChange={(e) => setEmail(e.target.value)}
//               // error={Boolean(errors.email)}
//               // helperText={errors.email}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Email />
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </div>
//           <div className={`text-field ${false ? "text-field-error" : ""}`}>
//             <TextField
//               variant="outlined"
//               placeholder="Password..."
//               type={showPassword ? "text" : "password"}
//               fullWidth
//               required
//               disabled={loginMutation.isPending}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               // error={Boolean(errors.password)}
//               // helperText={errors.password}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Lock />
//                   </InputAdornment>
//                 ),
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <IconButton
//                       aria-label="toggle password visibility"
//                       onClick={handleClickShowPassword}
//                     >
//                       {showPassword ? <VisibilityOff /> : <Visibility />}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </div>
//           {/* {errors.login && (
//             <Typography style={{ color: "red" }}>{errors.login}</Typography>
//           )} */}
//           <Button
//             variant="contained"
//             color="primary"
//             type="submit"
//             fullWidth
//             disabled={loginMutation.isPending}
//           >
//             Login
//           </Button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import "../styles/Login.css";
import { useLoginMutation } from "../services/authService";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const loginMutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleClickShowPassword = () => setShowPassword((prev) => !prev);

  const onSubmit = async (data) => {
    setLoginError("");
    try {
      await loginMutation.mutateAsync(data);
    } catch (error) {
      setLoginError("Invalid email or password.");
    }
  };

  return (
    <div className="main-cont">
      <div className="login-box">
        <Typography variant="h4" gutterBottom>
          Welcome back!
        </Typography>
        <Typography variant="body1" gutterBottom>
          Simplify your chatbot log management.
        </Typography>
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <div
            className={`text-field ${errors.email ? "text-field-error" : ""}`}
          >
            <TextField
              type="email"
              variant="outlined"
              placeholder="Email..."
              fullWidth
              required
              disabled={loginMutation.isPending}
              error={Boolean(errors.email)}
              helperText={errors.email ? errors.email.message : ""}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g,
                  message: "Invalid email format",
                },
              })}
            />
          </div>
          <div
            className={`text-field ${
              errors.password ? "text-field-error" : ""
            }`}
          >
            <TextField
              variant="outlined"
              placeholder="Password..."
              type={showPassword ? "text" : "password"}
              fullWidth
              required
              disabled={loginMutation.isPending}
              error={Boolean(errors.password)}
              helperText={errors.password ? errors.password.message : ""}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />
          </div>
          {loginError && (
            <Typography
              style={{
                color: "red",
                marginBottom: "1rem",
                textAlign: "center",
              }}
            >
              {loginError}
            </Typography>
          )}
          <Button
            variant="contained"
            color="primary"
            type="submit"
            fullWidth
            disabled={loginMutation.isPending}
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
