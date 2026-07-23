import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { createUserDocument } from "@/firebase/firestore";
import {
  onAuthStateChanged,
  User,
} from "firebase/auth";

import { auth } from "@/firebase/auth";

type AuthContextType = {
  user: User | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      try {
        await createUserDocument(firebaseUser);
      } catch (error) {
        console.error("Failed to create user document:", error);
      }
    }

    setUser(firebaseUser);
    setLoading(false);
  });

  return unsubscribe;
}, []);


  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}