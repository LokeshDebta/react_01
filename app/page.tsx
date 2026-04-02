import FeedbackForm from "../components/FeedbackForm"

export default function Home() {
  return (
    <main className="page">
      <div className="card">
        <h1>Smart Feedback App</h1>
        <FeedbackForm />
      </div>
    </main>
  )
}