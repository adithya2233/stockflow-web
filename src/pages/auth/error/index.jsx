import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import AuthLayout from "../../../layouts/AuthLayout";
import { useNavigate } from "react-router-dom";

function Error() {
  const navigate = useNavigate();

  return (
    <div>
      <AuthLayout>
        <Card className="mx-auto w-full max-w-sm">
          <CardHeader>
            <div className="flex items-center justify-center font font-bold text-2xl text-red-500">
              ERROR
            </div>
            <CardDescription>Something went wrong...</CardDescription>
          </CardHeader>
          <CardContent className="-mb-(--card-spacing)">
            <div className="-mx-(--card-spacing) max-h-48 space-y-4 overflow-y-scroll border-t bg-muted/50 px-(--card-spacing) py-4 text-sm leading-relaxed">
              <p>You entered a wrong URL. So check again your URL please...</p>
              <div className="flex items-center justify-center">
                <p>
                  <b>Thank you!</b>
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" onClick={() => navigate("/")}>
              Home
            </Button>
            <Button onClick={() => navigate("/login")}>Login</Button>
          </CardFooter>
        </Card>
      </AuthLayout>
    </div>
  );
}

export default Error;
