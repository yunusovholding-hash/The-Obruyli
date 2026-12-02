import { useState } from "react";
import { View, Text, TextInput, Pressable, Alert, ScrollView } from "react-native";
import { router } from "expo-router";
import { supabase } from "../src/supabase";
import { useAuth } from "../src/auth";
import { styles } from "../src/styles";

export default function Admin() {
  const { profile } = useAuth();
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("");
  const [busy, setBusy] = useState(false);

  async function addQuote() {
    if (!profile?.is_admin) { Alert.alert("Ruxsat yo‘q", "Bu bo‘lim faqat administrator uchun."); return; }
    if (!body.trim()) { Alert.alert("Iqtibos matnini kiriting"); return; }
    setBusy(true);
    const { error } = await supabase.from("quotes").insert({ body: body.trim(), author: author.trim() || null });
    setBusy(false);
    if (error) Alert.alert("Saqlanmadi", error.message);
    else { setBody(""); setAuthor(""); Alert.alert("Saqlandi", "Iqtibos muvaffaqiyatli qo‘shildi."); }
  }

  if (!profile?.is_admin) return <View style={styles.center}><Text style={styles.muted}>Admin huquqi talab qilinadi.</Text><Pressable onPress={()=>router.back()}><Text style={styles.goldLink}>Orqaga</Text></Pressable></View>;

  return <ScrollView contentContainerStyle={styles.page}>
    <Pressable onPress={()=>router.back()}><Text style={styles.goldLink}>‹ Orqaga</Text></Pressable>
    <Text style={styles.brand}>THE OBRUYLI</Text>
    <Text style={styles.heading}>Admin panel</Text>
    <Text style={styles.muted}>Yangi kunlik iqtibos qo‘shish</Text>
    <TextInput style={[styles.input, {minHeight:130, textAlignVertical:"top"}]} multiline placeholder="Iqtibos matni…" placeholderTextColor="#777" value={body} onChangeText={setBody}/>
    <TextInput style={styles.input} placeholder="Muallif (ixtiyoriy)" placeholderTextColor="#777" value={author} onChangeText={setAuthor}/>
    <Pressable style={styles.goldButton} onPress={addQuote} disabled={busy}><Text style={styles.goldButtonText}>{busy ? "Saqlanmoqda…" : "IQTIBOSNI SAQLASH"}</Text></Pressable>
    <Text style={styles.footnote}>Iqtiboslar bazaga yoziladi va barcha foydalanuvchilarga ko‘rinadi.</Text>
  </ScrollView>;
}