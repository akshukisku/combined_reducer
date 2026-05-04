import React, { useContext } from "react";
import AuthContext from "../../context/auth/CreateAuthContext";
import { Box, Button, Card, Container, Typography } from "@mui/material";
import DynamicInput from "../../components/DynamicInput";
import { logininputfield } from "../../services/json/login.input";
import { useForm } from "react-hook-form";
import type { Loginformvalue } from "../../typescript/interface/auth.interface";
import { loginSchema } from "../../services/validation/login.validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Loginformvalue>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      //   role: "user",
    },
  });

  const authContext = useContext(AuthContext);
  console.log(authContext);
  if (!authContext) {
    throw new Error("Auth Context Doesn't Provided");
  }

  return (
    <Container
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <Card sx={{ width: 400, padding: 4 }}>
        <Typography variant="h3" sx={{ textAlign: "center", mb: 2 }}>
          Login
        </Typography>
        <Box
          component="form"
          // onSubmit={handleSubmit(onSubmit)}
          sx={{ display: "flex", flexDirection: "column", gap: 4 }}
        >
          {logininputfield.map((int) => (
            <DynamicInput
              key={int.name}
              name={int.name}
              label={int.label}
              type={int.type}
              required={int.required}
              register={register}
              errors={errors}
            />
          ))}
          {/* {isError && (
            <Typography sx={{ color: "red", mb: 2 }}>{isError}</Typography>
          )} */}
          <Button type="submit" variant="contained">
            {/* {isLoading ? "loading..." : "Login"} */}
            Login
          </Button>
        </Box>
        <Typography sx={{ marginTop: "20px" }}>
          Create an Account{" "}
          <span
            style={{ textDecoration: "underline", cursor: "pointer",fontWeight:"bold" }}
            onClick={() => navigate("/register")}
          >
            {" "}
            Signup{" "}
          </span>
        </Typography>
      </Card>
    </Container>
  );
};

export default Login;
