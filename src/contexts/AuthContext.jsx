import { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isDemoMode } from '../lib/supabase'
import { demoUser } from '../lib/demoData'
const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null), [loading, setLoading] = useState(true)
  useEffect(() => { if (isDemoMode) { setUser(demoUser); setLoading(false); return }; supabase.auth.getSession().then(({ data: { session } }) => { setUser(session?.user ?? null); setLoading(false) }); const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => { setUser(session?.user ?? null) }); return () => subscription.unsubscribe() }, [])
  const signIn = async (e, p) => { if (isDemoMode) { setUser(demoUser); return { error: null } }; const { error } = await supabase.auth.signInWithPassword({ email: e, password: p }); return { error } }
  const signUp = async (e, p) => { if (isDemoMode) { setUser(demoUser); return { error: null } }; const { error } = await supabase.auth.signUp({ email: e, password: p }); return { error } }
  const signOut = async () => { if (isDemoMode) { setUser(null); return }; await supabase.auth.signOut(); setUser(null) }
  return (<AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, isDemoMode }}>{children}</AuthContext.Provider>)
}
export const useAuth = () => { const c = useContext(AuthContext); if (!c) throw new Error('useAuth must be used within AuthProvider'); return c }
