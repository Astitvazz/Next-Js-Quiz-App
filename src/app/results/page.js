"use client"
import React from 'react'
import useQuizStore from '../store/quizStore'
import Card from '@/components/Card';
import { useRouter } from 'next/navigation';
function page() {
    const router=useRouter();
    const {
    difficulty,
    questions,
    currentQuestionIndex,
    answerList,
    setDifficulty,
    setQuestions,
    setCurrentQuestionIndex,
    setAnswerList,
    score,setScore,
  } = useQuizStore()

  for(let i=0;i<questions.length;i++){
    questions[i]={...questions[i],selected_answer:answerList[i]||""};
  }
  return (
    <div className='pt-20 flex flex-col items-center justify-center min-h-screen'>
        <h1 className='text-[20px] font-extrabold '>Results</h1>
        <h2 className='text-[16px] font-bold '>Your Score is {score}/10</h2>
        {questions.map((item, index) => {
            return(
                <Card key={index} element={item} />
            )
        })}
        <button className='w-[40%] bg-blue-600 mb-4' onClick={()=>{
            router.push('/');
            setDifficulty("Easy");
            setCurrentQuestionIndex(0);
            setQuestions([]);
            setAnswerList([]);
            setScore(0);
            
        }}>Go to Home</button>
    </div>
  )
}

export default page
