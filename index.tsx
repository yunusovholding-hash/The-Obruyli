import { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, ScrollView, Alert } from "react-native";
import { router } from "expo-router";
import { supabase } from "../src/supabase";
import { useAuth } from "../src/auth";
import { scheduleDailyReminder } from "../src/notifications";
import { styles } from "../src/styles";

type Quote = { id: string; body: string; author: string | null; created_at: string };

export default function Home() {
  const { session, profile, loading, signOut } = useAuth();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadQuotes() {
    const { data, error } = await supabase.from("quotes").select("*").order("created_at", { ascending: false }).limit(50);
    if (!error && data?.length) { setQuotes(data); setQuote(data[0]); }
  }
  useEffect(() => { if (session) loadQuotes(); }, [session]);

  async function login() {
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) Alert.alert("Kirish amalga oshmadi", error.message);
  }
  async function register() {
    setBusy(true);
    const { error } = await supabase.auth.signUp({ email: email.trim(), password });
    setBusy(false);
    Alert.alert(error ? "Xatolik" : "Ro‘yxatdan o‘tish", error?.message ?? "Emailingizni tasdiqlang, so‘ng tizimga kiring.");
  }

  if (loading) return <View style={styles.center}><Text style={styles.muted}>Yuklanmoqda…</Text></View>;

  if (!session) return <ScrollView contentContainerStyle={styles.authWrap}>
    <Text style={styles.brand}>THE OBRUYLI</Text>
    <Text style={styles.tagline}>OBRO‘  •  NU FUZ  •  DARAJA</Text>
    <View style={styles.panel}>
      <Text style={styles.heading}>Xush kelibsiz</Text>
      <Text style={styles.muted}>Kundalik fikr. Katta maqsad.</Text>
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#777" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}/>
      <TextInput style={styles.input} placeholder="Parol (kamida 6 belgi)" placeholderTextColor="#777" secureTextEntry value={password} onChangeText={setPassword}/>
      <Pressable style={styles.goldButton} onPress={login} disabled={busy}><Text style={styles.goldButtonText}>{busy ? "Kuting…" : "Kirish"}</Text></Pressable>
      <Pressable style={styles.outlineButton} onPress={register} disabled={busy}><Text style={styles.outlineText}>Hisob yaratish</Text></Pressable>
    </View>
    <Text style={styles.footnote}>The Obruyli — shaxsiy motivatsiya makoni</Text>
  </ScrollView>;

  return <ScrollView contentContainerStyle={styles.page}>
    <View style={styles.top}>
      <View><Text style={styles.brandSmall}>THE OBRUYLI</Text><Text style={styles.muted}>Xush kelibsiz</Text></View>
      <Pressable onPress={async()=>{await signOut();}}><Text style={styles.goldLink}>Chiqish</Text></Pressable>
    </View>
    <View style={styles.hero}>
      <Text style={styles.eyebrow}>BUGUNGI IQTIBOS</Text>
      <Text style={styles.quote}>{quote?.body ?? "Har bir katta natija kichik, ammo izchil qadamdan boshlanadi."}</Text>
      {!!quote?.author && <Text style={styles.author}>— {quote.author}</Text>}
      <Text style={styles.goldLine}>THE OBRUYLI</Text>
    </View>
    <Pressable style={styles.outlineButton} onPress={async()=>{await scheduleDailyReminder(); Alert.alert("Tayyor", "Kunlik eslatma 07:00 ga sozlandi. Bildirishnomalarga ruxsat berilgan bo‘lishi kerak.");}}>
      <Text style={styles.outlineText}>07:00 bildirishnomasini sozlash</Text>
    </Pressable>
    {profile?.is_admin && <Pressable style={styles.goldButton} onPress={()=>router.push("/admin")}><Text style={styles.goldButtonText}>ADMIN PANEL</Text></Pressable>}
    <Text style={styles.sectionTitle}>So‘nggi iqtiboslar</Text>
    {quotes.map(q=><View key={q.id} style={styles.quoteRow}><Text style={styles.quoteList}>{q.body}</Text>{!!q.author && <Text style={styles.muted}>— {q.author}</Text>}</View>)}
    {!quotes.length && <Text style={styles.muted}>Hozircha iqtiboslar yo‘q. Admin yangi iqtibos qo‘shishi mumkin.</Text>}
  </ScrollView>;
}