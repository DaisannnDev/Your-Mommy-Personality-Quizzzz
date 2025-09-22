import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Userform from './components/Userform';
import Question from './components/Question';
import UserProvider, { UserContext } from './components/Usercontext';
import Result from './components/Result';
import "./index.css";

const questions = [
    {
        question: "What's your favorite color?",
        options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },
    {
        question: "Pick a weekend vibes:",
        options: ["Hiking 🥾", "Drinking🍺", "Beach🏝️", "Gaming 🎮"],
    },
    {
        question: "Choose a pet:",
        options: ["Dog 🐶", "Dragon 🐉", "Cat 🐈", "Dolphin🐬", "Your GF/BF 🤦‍♀️ 🤷‍♂️"]
    },
    {
        question: "What's your favorite 🥵?",
        options: ["Dick🍆", "Titty🍼", "Pussy🦪"]
    },
];

const keywords = {
  Fire: "fire",
  Water: "water",
  Earth: "earth",
  Air: "air",
  Horny: "horny"
};

const elements = {
    Fire: ["Red 🔴", "Gaming 🎮", "Dragon 🐉"],
    Water: ["Blue 🔵","Drinking🍺","Dolphin🐬"],
    Earth: ["Green 🟢","Hiking 🥾","Dog 🐶"],
    Air: ["Yellow 🟡","Beach🏝️","Cat 🐈"],
    Horny: ["Drinking🍺","Your GF/BF 🤦‍♀️ 🤷‍♂️","Dick🍆", "Titty🍼", "Pussy🦪"]
};

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userName, setUserName] = useState("");
  const [element, setElement] = useState("");
  const [artwork, setArtwork] = useState(null);
  
  const contextValue = {
    userName,
    setUserName
  }; 

function handleAnswerSelect(answer) {
    setAnswers((prev) => [...prev, answer]);
    setCurrentQuestionIndex((prev) => prev + 1);
}

function handleUserFormSubmit(name) {
    setUserName(name);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setElement("");
    setArtwork(null);
}

function determineElement(answers) {
    const counts = {};
    answers.forEach((answer) => {
      Object.entries(elements).forEach(([element, choices]) => {
        if (choices.includes(answer)) {
          counts[element] = (counts[element] || 0) + 1;
        }
      });
    });
    return Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b), Object.keys(counts)[0]);
  }

    async function fetchArtwork(keywords) {
        try {
            const searchURL = `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(
                keywords        
            )}`;
            const searchResponse = await fetch(searchURL).then((res) => res.json());
            if (!searchResponse.objectIDs || searchResponse.objectIDs.length === 0) {
                setArtwork(null);
                return;
            }

            const firstId = searchResponse.objectIDs[0];
            const objectURL = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${firstId}`;
            const objectResponse = await fetch(objectURL).then((res) => res.json());
            setArtwork(objectResponse?.primaryImage ? objectResponse : null);
        } catch (e) {
            console.error(e);
            setArtwork(null);
        }
    }

  useEffect(() => {
    if (currentQuestionIndex === questions.length) {
      const selectedElement = determineElement(answers);
      setElement(selectedElement);
      fetchArtwork(keywords[selectedElement]);
    }
  }, [currentQuestionIndex]);

  return (
    <div className="App">
          <UserProvider value={contextValue}>
        <Header />
        <Routes>
          <Route path="/" element={<Userform onSubmit={handleUserFormSubmit} />} />
          <Route
            path="/quiz"
            element={
              currentQuestionIndex < questions.length ? (
                <Question
                  question={questions[currentQuestionIndex].question}
                  options={questions[currentQuestionIndex].options}
                  onAnswerSelected={handleAnswerSelect}
                />
              ) : (
                <Result element={element} artwork={artwork} />
              )
            }
          />
        </Routes>
      </UserProvider>
    </div>
  );
}
      


