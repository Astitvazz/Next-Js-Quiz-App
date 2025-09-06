"use client"
import React from "react"

function Card({ element }) {
  const isCorrect = element.selected_answer === element.correct_answer

  return (
    <div className="w-[90%] max-w-2xl bg-white shadow-lg rounded-2xl p-4 mb-4 border border-gray-200">
      {/* Question */}
      <h2 className="text-lg font-semibold text-gray-800 mb-2">
        Q: {element.question}
      </h2>

      {/* Your Answer */}
      <p
        className={`p-2 rounded-lg mb-2 ${
          isCorrect ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        }`}
      >
        Your Answer: {element.selected_answer}
      </p>

      {/* Correct Answer */}
      {!isCorrect && (
        <p className="p-2 rounded-lg bg-blue-100 text-blue-700">
          Correct Answer: {element.correct_answer}
        </p>
      )}
    </div>
  )
}

export default Card
