"use client";

import { useRef } from "react";

// The redesign's reviews carousel: a horizontal scroll track that snaps, with
// arrows that move it one card at a time. Swipe works on touch without any JS.
export default function ReviewsTrack({ reviews, id = "reviews" }) {
  const track = useRef(null);

  function nudge(dir) {
    const t = track.current;
    const card = t?.querySelector(".card");
    if (!card) return;
    t.scrollBy({
      left: (card.getBoundingClientRect().width + 24) * dir,
      behavior: "smooth",
    });
  }

  return (
    <div className="car">
      <div className="track" id={id} ref={track}>
        {reviews.map((r, i) => (
          <div className="card" key={`${r.name}-${i}`}>
            <q>{r.quote}</q>
            <div className="who">
              {r.name}
              {r.title && <i>{r.title}</i>}
            </div>
          </div>
        ))}
      </div>
      <div className="cbtns">
        <button type="button" onClick={() => nudge(-1)} aria-label="Previous">
          &larr;
        </button>
        <button type="button" onClick={() => nudge(1)} aria-label="Next">
          &rarr;
        </button>
      </div>
    </div>
  );
}
