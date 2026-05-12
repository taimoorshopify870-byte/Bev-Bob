"use client";

import { useState } from "react";
import { Star } from "lucide-react";

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  body: string;
}

export default function Reviews() {
  const [reviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ author: "", rating: 5, body: "" });
  const [submitted, setSubmitted] = useState(false);

  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((r) => r.rating === star).length }));

  return (
    <section className="py-16 bg-white border-t border-[#eee]">
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <h2 className="text-2xl text-black">Customer Reviews</h2>
          <button className="bg-[#222] text-white text-sm font-semibold px-5 py-2.5 hover:bg-[#ff6a29] transition-colors" onClick={() => setShowForm((v) => !v)}>Write a Review</button>
        </div>

        <div className="flex flex-col md:flex-row gap-10 mb-10">
          <div className="text-center md:text-left flex-shrink-0">
            <div className="text-5xl font-bold text-black" style={{ fontFamily: "'Archivo Black', sans-serif" }}>{avgRating.toFixed(1)}</div>
            <div className="flex justify-center md:justify-start gap-0.5 my-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4" fill={s <= Math.round(avgRating) ? "#ff6a29" : "none"} stroke={s <= Math.round(avgRating) ? "#ff6a29" : "#ccc"} />
              ))}
            </div>
            <p className="text-sm text-[#888]">Based on {reviews.length} reviews</p>
          </div>
          <div className="flex-1 space-y-2">
            {ratingCounts.map(({ star, count }) => {
              const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
              return (
                <div key={star} className="flex items-center gap-3">
                  <span className="text-xs text-[#555] w-10 shrink-0">{star} star</span>
                  <div className="flex-1 h-2.5 bg-[#eee] rounded-full overflow-hidden">
                    <div className="h-full bg-[#ff6a29] rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-[#555] w-8 text-right">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {showForm && (
          <div className="border border-[#eee] p-6 mb-8 bg-[#f9f9f9]">
            <h3 className="text-lg font-bold text-black mb-4">Write a Review</h3>
            {submitted ? (
              <p className="text-[#ff6a29] font-semibold">Thank you for your review!</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#333] uppercase tracking-wider mb-1.5">Your Name</label>
                  <input type="text" required value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full border border-[#ddd] px-3 py-2.5 text-sm focus:outline-none focus:border-[#ff6a29]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333] uppercase tracking-wider mb-1.5">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button type="button" key={s} onClick={() => setForm({ ...form, rating: s })}>
                        <Star className="w-6 h-6" fill={s <= form.rating ? "#ff6a29" : "none"} stroke={s <= form.rating ? "#ff6a29" : "#ccc"} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333] uppercase tracking-wider mb-1.5">Review</label>
                  <textarea required rows={4} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="w-full border border-[#ddd] px-3 py-2.5 text-sm focus:outline-none focus:border-[#ff6a29] resize-none" />
                </div>
                <button type="submit" className="bg-[#222] text-white text-sm font-semibold px-6 py-3 hover:bg-[#ff6a29] transition-colors">Submit Review</button>
              </form>
            )}
          </div>
        )}

        {reviews.length === 0 ? (
          <p className="text-[#888] text-sm py-4">There are no reviews yet.</p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-[#eee] pb-6">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5" fill={s <= review.rating ? "#ff6a29" : "none"} stroke={s <= review.rating ? "#ff6a29" : "#ccc"} />
                    ))}
                  </div>
                  <span className="font-semibold text-sm text-black">{review.author}</span>
                </div>
                <p className="text-xs text-[#888] mb-2">{review.date}</p>
                <p className="text-sm text-[#555] leading-relaxed font-normal">{review.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
