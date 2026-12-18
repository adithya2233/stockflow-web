import { useState } from "react";

import { NavLink, useNavigate } from "react-router-dom";
import { House } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import AuthLayout from "../../../layouts/AuthLayout";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }
  function handleSubmit(event) {
    alert(JSON.stringify(form));
  }

  const navigate = useNavigate();
  return (
    <div>
      <div className="flex items-center justify-center ">
        <Button
          variant="outline"
          className="bg-orange-400 hover:cursor-pointer hover:bg-orange-500 rounded-full"
          onClick={() => navigate("/")}
        >
          <House />
        </Button>
      </div>
      <AuthLayout>
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="m@example.com"
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 mt-5"
              >
                Login
              </Button>
            </form>
            <p className="mt-6 text-center text-sm text-muted-foreground">
              New to StockFlow?{" "}
              <NavLink
                to="/sing-up"
                className="font-medium text-orange-600 hover:underline"
              >
                Sign up
              </NavLink>
            </p>
          </CardContent>
        </Card>
      </AuthLayout>
    </div>
  );
}

export default Login;
