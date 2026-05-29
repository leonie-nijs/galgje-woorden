"use client";

import { useState } from "react";

const words = [
  { word: "kat", difficulty: "makkelijk" },
  { word: "boom", difficulty: "makkelijk" },
  { word: "fiets", difficulty: "makkelijk" },
  { word: "appel", difficulty: "makkelijk" },
  { word: "school", difficulty: "makkelijk" },

  { word: "venster", difficulty: "gemiddeld" },
  { word: "bibliotheek", difficulty: "gemiddeld" },
  { word: "computer", difficulty: "gemiddeld" },
  { word: "vakantie", difficulty: "gemiddeld" },

  { word: "xylophone", difficulty: "moeilijk" },
  { word: "encyclopedie", difficulty: "moeilijk" },
  { word: "quarantaine", difficulty: "moeilijk" },
  { word: "rhythmisch", difficulty: "moeilijk" },
];

export default function Home() {
  const [difficulty, setDifficulty] = useState("makkelijk");
  const [length, setLength] = useState("alle");
  const [chosenWord, setChosenWord] = useState("");

  function getRandomWord() {
    let filteredWords = words.filter((item) => item.difficulty === difficulty);

    if (length !== "alle") {
      filteredWords = filteredWords.filter(
        (item) => item.word.length === Number(length)
      );
    }

    if (filteredWords.length === 0) {
      setChosenWord("Geen woord gevonden met deze keuze.");
      return;
    }

    const randomIndex = Math.floor(Math.random() * filteredWords.length);
    setChosenWord(filteredWords[randomIndex].word);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-md max-w-md w-full">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Galgje woordkiezer
        </h1>

        <label className="block mb-2 font-semibold">Moeilijkheid</label>
        <select
          className="w-full border p-3 rounded mb-4"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="makkelijk">Makkelijk</option>
          <option value="gemiddeld">Gemiddeld</option>
          <option value="moeilijk">Moeilijk</option>
        </select>

        <label className="block mb-2 font-semibold">Aantal letters</label>
        <select
          className="w-full border p-3 rounded mb-6"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        >
          <option value="alle">Alle lengtes</option>
          <option value="3">3 letters</option>
          <option value="4">4 letters</option>
          <option value="5">5 letters</option>
          <option value="6">6 letters</option>
          <option value="7">7 letters</option>
          <option value="8">8 letters</option>
          <option value="9">9 letters</option>
          <option value="10">10 letters</option>
          <option value="11">11 letters</option>
          <option value="12">12 letters</option>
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