import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CommerceProvider } from "./hooks/useCommerce";
import { AuthProvider } from "./hooks/useAuth";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <CommerceProvider>
        <App />
      </CommerceProvider>
    </AuthProvider>
  </BrowserRouter>
);
