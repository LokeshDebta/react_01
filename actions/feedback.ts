"use server"

export async function submitFeedback(prevState: any, formData: FormData) {

  const name = formData.get("name")
  const message = formData.get("message")
  const rating = formData.get("rating")

  const newFeedback = {
    id: Date.now(),
    name,
    message,
    rating
  }

  return {
    feedbacks: [
      ...(prevState?.feedbacks ?? []),
      newFeedback
    ]
  }
}