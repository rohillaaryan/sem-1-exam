const reviews = [
  { who: "Maya", text: "The croissants are the best in town." },
  { who: "Leo", text: "Sourdough with a perfect crust." },
  { who: "Priya", text: "Friendly staff and warm rolls." },
];

export default function Reviews() {
  return (
    <section className="reviews">
      <h2>What our neighbours say</h2>
      <ul>
        {reviews.map((r) => (
          <li key={r.who}>
            <strong>{r.who}:</strong> {r.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
