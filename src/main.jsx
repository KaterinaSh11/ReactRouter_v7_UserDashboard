import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { AuthProvider } from "./AuthContext";
import { UserProvider } from "./UserContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  </AuthProvider>,
);
