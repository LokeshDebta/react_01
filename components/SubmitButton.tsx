"use client"

import { useActionState } from "react"
import { submitFeedback } from "../actions/feedback"
import SubmitButton from "./SubmitButton"

export default function FeedbackForm() {

  const [state, action] = useActionState(submitFeedback, { feedbacks: [] })

  return (

    <div className="bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Submit Feedback
      </h2>

      <form action={action} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        <textarea
          name="message"
          placeholder="Write your feedback"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
          required
        />

        <select
          name="rating"
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-400 outline-none"
        >
          <option value="5">⭐ 5 - Excellent</option>
          <option value="4">⭐ 4 - Good</option>
          <option value="3">⭐ 3 - Average</option>
          <option value="2">⭐ 2 - Poor</option>
          <option value="1">⭐ 1 - Bad</option>
        </select>

        <SubmitButton />

      </form>

      {/* Feedback list */}

      <div className="mt-8">

        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          User Feedback
        </h3>

        {state.feedbacks.map((fb: any) => (

          <div
            key={fb.id}
            className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-lg mb-3 shadow"
          >

            <p className="font-bold text-purple-700">{fb.name}</p>

            <p className="text-gray-700">{fb.message}</p>

            <p className="text-yellow-500 font-semibold">
              ⭐ {fb.rating}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}