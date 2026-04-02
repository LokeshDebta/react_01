export default function FeedbackList({ feedbacks }: any) {

  return (

    <div>

      <h2>Feedback List</h2>

      {feedbacks.map((f: any) => (

        <div key={f.id}>
         <p> {f.message} Rating: {f.rating} </p>
        </div>

      ))}

    </div>

  )
}