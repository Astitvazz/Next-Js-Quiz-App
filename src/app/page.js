"use client";
import Image from "next/image";
import { Link, Trophy } from "lucide-react";
import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import useQuizStore from "./store/quizStore";

export default function Home() {
  const {difficulty,setDifficulty} = useQuizStore();

  const router = useRouter();
  const handleSelect = (e) => {
    setDifficulty(e.target.value);
    alert(difficulty)
    console.log(difficulty);
  };
  

  return (
    <>
      <div className="h-screen w-full flex items-center justify-center">
        <div className="h-[70%] w-[30%] flex flex-col items-center justify-start">
          <h1 className="text-[100px] font-extrabold">Quiz Master</h1>
          <p>Increase your wisdom with general knowledge questions</p>
          <p className="text-xl">Choose difficulty:</p>
          <select className="w-[40%] m-4" onChange={handleSelect} value={difficulty}>
            <option value="Easy"  >Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <button className="w-[40%] bg-blue-600 " onClick={()=>{
            router.push('/quiz');
          }}>Start Quiz</button>
        </div>
      </div>
    </>
  );
}
