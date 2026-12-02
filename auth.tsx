import React, { createContext, useContext, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
type Profile = { id: string; is_admin: boolean };
type AuthValue = { session: Session | null; profile: Profile | null; loading: boolean; signOut: () => Promise<void> };
const Ctx = createContext<AuthValue>({ session:null, profile:null, loading:true, signOut:async()=>{} });
export function AuthProvider({children}:{children:React.ReactNode}) {
  const [session,setSession] = useState<Session|null>(null);
  const [profile,setProfile] = useState<Profile|null>(null);
  const [loading,setLoading] = useState(true);
  async function loadProfile(userId:string) {
    const {data} = await supabase.from("profiles").select("id,is_admin").eq("id",userId).maybeSingle();
    setProfile(data ?? {id:userId,is_admin:false});
  }
  useEffect(()=>{
    supabase.auth.getSession().then(({data})=>{setSession(data.session); if(data.session) loadProfile(data.session.user.id); setLoading(false);});
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,next)=>{setSession(next); if(next) setTimeout(()=>loadProfile(next.user.id),0); else setProfile(null);});
    return ()=>subscription.unsubscribe();
  },[]);
  return <Ctx.Provider value={{session,profile,loading,signOut:async()=>{await supabase.auth.signOut();}}}>{children}</Ctx.Provider>;
}
export const useAuth=()=>useContext(Ctx);