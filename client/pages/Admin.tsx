import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminWelcome from "@/components/admin/AdminWelcome";

const WELCOME_MS = 2800;

export default function Admin() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [welcoming, setWelcoming] = useState(false);
  const signedInRef = useRef<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      signedInRef.current = !!data.session;
      setSignedIn(!!data.session);
    });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" && signedInRef.current === false) setWelcoming(true);
      signedInRef.current = !!session;
      setSignedIn(!!session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!welcoming) return;
    const timer = window.setTimeout(() => setWelcoming(false), WELCOME_MS);
    return () => window.clearTimeout(timer);
  }, [welcoming]);

  if (signedIn === null) {
    return <div className="p-8 text-center text-muted-foreground">Loading...</div>;
  }

  if (welcoming) return <AdminWelcome />;

  return signedIn ? <AdminDashboard /> : <AdminLogin />;
}
