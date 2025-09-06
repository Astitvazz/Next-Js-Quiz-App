"use client"
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import useQuizStore from '../store/quizStore'
import { useRouter } from 'next/navigation'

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
    setAnswerList,score,setScore,
  } = useQuizStore()
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            // pick a random index from 0 to i
            const j = Math.floor(Math.random() * (i + 1));

            // swap elements at i and j
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    const handleSubmit=()=>{
        const arr=[];
        let score=0;
        for(let i=0;i<questions.length;i++){
            arr.push(questions[i].correct_answer);
        }
        for(let i=0;i<answerList.length;i++){
            if(arr[i]===answerList[i]){
                score++;
            }
        }
        setScore(score);
        
        alert(`Your score is ${score}/10`);
        router.push('/results');
    }

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await axios.get("https://opentdb.com/api.php?amount=10&difficulty=medium");
                const data = response.data.results;
                const realArray = [];
                for (let i = 0; i < data.length; i++) {
                    const currobj = data[i];
                    const allOptions = [...currobj.incorrect_answers, currobj.correct_answer];
                    shuffleArray(allOptions);
                    const newobj = {
                        ...currobj, all_options: allOptions
                    };
                    realArray.push(newobj);

                }

                
                setQuestions(realArray);
                
            }
            catch (error) {
                console.error("This error has occured:", error)
            }
        }
        fetchQuestions();
    }, [])
    const handleAnsweSubmit=(e)=>{
        if(answerList.length<=10){
        const answer=e.target.value;
        answerList[currentQuestionIndex]=answer;
        setAnswerList(answerList);
        console.log(answerList);
        }
    }

    const handleNext=()=>{
        if(currentQuestionIndex+1>=questions.length){
            return;
        }
        setCurrentQuestionIndex(currentQuestionIndex+1);
    }
    const handlePrevious=()=>{
        if(currentQuestionIndex<=0){
            return;
        }
        setCurrentQuestionIndex(currentQuestionIndex-1);
    }
    return (
        <div className='pt-20 flex flex-col m-4 items-center justify-center min-h-screen'>
            
            <p>{currentQuestionIndex+1}/10</p>
            <p>{questions.length>0? questions[currentQuestionIndex].question:<div className="flex items-center justify-center min-h-screen">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>}</p>
            {questions.length>0? questions[currentQuestionIndex].all_options.map((option, index)=>{
                return(
                    <button value={option} key={index} className='m-2 p-2 border border-black rounded-md hover:bg-gray-200 cursor-pointer' onClick={handleAnsweSubmit}>
                        {option}
                    </button>
                )
            }):""}
            {currentQuestionIndex>=9?<button className='w-[200px] h-[50px] bg-indigo-500 m-4' onClick={handleSubmit}>Submit</button>:
            <button className='w-[200px] h-[50px] bg-indigo-500 m-4' onClick={handleNext}>Next</button>}
            
            <button className='w-[200px] h-[50px] bg-indigo-500 m-4' onClick={handlePrevious}>Previous</button>
        </div>
    )
}

export default page
