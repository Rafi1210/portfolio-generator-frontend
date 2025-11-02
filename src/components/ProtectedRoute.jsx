import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

useEffect(() => {
  async function checkSession() {
    const { data: { session } } = await supabase.auth.getSession();
    setSession(session);
    setLoading(false);
  }
  checkSession();

  const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
    setSession(session);
    setLoading(false);
  });

  return () => listener.subscription.unsubscribe();
}, []);


  if (loading) return <div>Loading...</div>;
  if (!session) return <Navigate to="/login" replace />;
  return children;
}
