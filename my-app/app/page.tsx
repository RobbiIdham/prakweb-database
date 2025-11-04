"use client";

import { useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Home() {
  useEffect(() => {
    checkConnection();
  }, []);

  async function checkConnection() {
    const { data, error } = await supabase.from("menu").select("*").limit(1);
    if (error) {
      console.error("Gagal konek ke supabase", error.message);
      alert("gagal konek ke supabasse" + error.message);
    } else {
      console.log("berhasil konek ke supabase");
      alert("berhasil konek ke supabase");
    }
  }
  return (
    <main style={{ padding: 20, textAlign: "center" }}>
      <h1>Tes koneksi supabase</h1>
      <p>Buka console.log(Ctrl+shift tab console) untuk lihat hasil tes</p>
    </main>
  );
}
