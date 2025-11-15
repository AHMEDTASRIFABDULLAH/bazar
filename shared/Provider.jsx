import { AuthProvider } from "./AuthContext";

export default function Provider({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
