"use server"

export async function submitFeedback(prevState: any, formData: FormData) {
  const name = formData.get("name") as string
  const message = formData.get("message") as string
  const rating = formData.get("rating") as string

  const newFeedback = {
    id: Date.now(),
    name,
    message,
    rating
  }

  return {
    feedbacks: [...(prevState?.feedbacks || []), newFeedback]
  }
}