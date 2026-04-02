"use client"

import { useActionState } from "react"
import { submitFeedback } from "../app/actions"

const initialState = {
  feedbacks: []
}

export default function FeedbackForm() {

  const [state, formAction] = useActionState(submitFeedback, initialState)

  return (
    <div>
      <form action={formAction}>

        <input
          name="name"
          placeholder="Your name"
          required
        />

        <textarea
          name="message"
          placeholder="Your feedback"
          required
        />

        <select name="rating">
          <option value="5">⭐ 5</option>
          <option value="4">⭐ 4</option>
          <option value="3">⭐ 3</option>
          <option value="2">⭐ 2</option>
          <option value="1">⭐ 1</option>
        </select>

        <button type="submit">
          Submit Feedback
        </button>

      </form>

      <h2>User Feedback</h2>

      {state.feedbacks.map((f: any) => (
        <div key={f.id}>
          <h3>{f.name}</h3>
          <p>{f.message}</p>
          <span>⭐ {f.rating}</span>
        </div>
      ))}

    </div>
  )
}