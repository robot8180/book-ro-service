import { useEffect, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminWelcome from "@/components/admin/AdminWelcome";
import AdminGoodbye from "@/components/admin/AdminGoodbye";

const WELCOME_MS = 2800;
const GOODBYE_MS = 3000;

function displayName(user: User) {
  const meta = user.user_metadata;
  return meta.full_name || meta.name || "Raheem";
}

export default function Admin() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [welcomeName, setWelcomeName] = useState<string | null>(null);
  const [goodbyeName, setGoodbyeName] = useState<string | null>(null);
  const signedInRef = useRef<boolean | null>(null);
  const nameRef = useRef("Raheem");

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (data.session) nameRef.current = displayName(data.session.user);
        signedInRef.current = !!data.session;
        setSignedIn(!!data.session);
      })
      .catch(() => {
        signedInRef.current = false;
        setSignedIn(false);
      });
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) nameRef.current = displayName(session.user);
      if (event === "SIGNED_IN" && signedInRef.current === false && session) {
        setWelcomeName(nameRef.current);
      }
      if (event === "SIGNED_OUT" && signedInRef.current === true) {
        setGoodbyeName(nameRef.current);
      }
      signedInRef.current = !!session;
      setSignedIn(!!session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!welcomeName) return;
    const timer = window.setTimeout(() => setWelcomeName(null), WELCOME_MS);
    return () => window.clearTimeout(timer);
  }, [welcomeName]);

  useEffect(() => {
    if (!goodbyeName) return;
    const timer = window.setTimeout(() => setGoodbyeName(null), GOODBYE_MS);
    return () => window.clearTimeout(timer);
  }, [goodbyeName]);

  if (signedIn === null) {
    return <div className="p-8 text-center text-muted-foreground">Loading...</div>;
  }

  if (goodbyeName) return <AdminGoodbye name={goodbyeName} />;
  if (welcomeName) return <AdminWelcome name={welcomeName} />;

  return signedIn ? <AdminDashboard /> : <AdminLogin />;
}
