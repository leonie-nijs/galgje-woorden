"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const words = [
  { word: "kat", difficulty: "makkelijk" },
  { word: "appel", difficulty: "makkelijk" },
  { word: "bibliotheek", difficulty: "gemiddeld" },
  { word: "quarantaine", difficulty: "moeilijk" },
];

async function isAllowedUser(email: string) {
  const normalizedEmail = email.trim().toLowerCase();

  const { data, error } = await supabase
    .from("allowed_users")
    .select("email")
    .eq("email", normalizedEmail)
    .maybeSingle();

  return !!data && !error;
}

export default function Home() {
  const [email, setEmail] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAllowed, setIsAllowed] = useState(false);
  const [isCheckingAccess, setIsCheckingAccess] = useState(true);
  const [message, setMessage] = useState("");
  const [difficulty, setDifficulty] = useState("makkelijk");
  const [chosenWord, setChosenWord] = useState("");

  useEffect(() => {
    async function checkCurrentUser() {
      const { data } = await supabase.auth.getUser();
      const currentEmail = data.user?.email ?? null;

      setUserEmail(currentEmail);

      if (currentEmail) {
        const allowed = await isAllowedUser(currentEmail);
        setIsAllowed(allowed);
      } else {
        setIsAllowed(false);
      }

      setIsCheckingAccess(false);
    }

    checkCurrentUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const currentEmail = session?.user.email ?? null;

        setUserEmail(currentEmail);

        if (currentEmail) {
          const allowed = await isAllowedUser(currentEmail);
          setIsAllowed(allowed);
        } else {
          setIsAllowed(false);
        }

        setIsCheckingAccess(false);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  async function login() {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setMessage("Vul eerst je e-mailadres in.");
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        emailRedirectTo: window.location.origin,
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Check je e-mail voor de login-link.");
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    setUserEmail(null);
    setIsAllowed(false);
  }

  function getRandomWord() {
    const filteredWords = words.filter((item) => item.difficulty === difficulty);

    if (filteredWords.length === 0) {
      setChosenWord("Geen woord gevonden.");
      return;
    }

    const randomIndex = Math.floor(Math.random() * filteredWords.length);
    setChosenWord(filteredWords[randomIndex].word);
  }

  if (isCheckingAccess) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <p>Toegang controleren...</p>
      </main>
    );
  }

  if (!userEmail || !isAllowed) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-md max-w-md w-full">
          <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

          <input
            className="w-full border p-3 rounded mb-4"
            type="email"
            placeholder="Vul je e-mailadres in"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            onClick={login}
            className="w-full bg-black text-white p-3 rounded font-semibold"
          >
            Stuur login-link
          </button>

          {message && <p className="mt-4 text-center">{message}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-md max-w-md w-full">
        <div className="flex justify-between mb-6">
          <p className="text-sm text-gray-500">{userEmail}</p>
          <button onClick={logout} className="text-sm underline">
            Uitloggen
          </button>
        </div>

        <h1 className="text-3xl font-bold mb-6 text-center">
          Galgje woordkiezer
        </h1>

        <label className="block mb-2 font-semibold">Moeilijkheid</label>
        <select
          className="w-full border p-3 rounded mb-6"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="makkelijk">Makkelijk</option>
          <option value="gemiddeld">Gemiddeld</option>
          <option value="moeilijk">Moeilijk</option>
        </select>

        <button
          onClick={getRandomWord}
          className="w-full bg-black text-white p-3 rounded font-semibold"
        >
          Geef random woord
        </button>

        {chosenWord && (
          <div className="mt-6 text-center">
            <p className="text-gray-500">Jouw woord:</p>
            <p className="text-3xl font-bold mt-2">{chosenWord}</p>
          </div>
        )}
      </div>
    </main>
  );
}