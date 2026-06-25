import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, User, Loader2, CheckCircle2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Comment {
  id: number;
  name: string;
  message: string;
  createdAt: string;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function CommentsSection() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; message?: string; general?: string }>({});
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchComments();
  }, []);

  async function fetchComments() {
    try {
      const res = await fetch("/api/comments");
      if (res.ok) {
        const data = await res.json() as Comment[];
        setComments(data);
      }
    } catch {
      // silently fail — comments are non-critical
    } finally {
      setLoading(false);
    }
  }

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Please enter your name";
    if (!message.trim()) e.message = "Please write your comment or suggestion";
    else if (message.trim().length > 1000) e.message = "Must be under 1000 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });

      if (!res.ok) throw new Error();
      const newComment = await res.json() as Comment;
      setComments((prev) => [newComment, ...prev]);
      setName("");
      setMessage("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setErrors({ general: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  const visibleComments = showAll ? comments : comments.slice(0, 4);

  return (
    <section id="comments" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-primary font-semibold text-sm mb-4">
            <MessageSquare className="w-4 h-4 text-accent" />
            Community Voice
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl lg:text-5xl font-bold text-primary mb-4 tracking-tight">
            Comments & Suggestions
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-xl mx-auto">
            Your feedback helps us grow. Share your thoughts, suggestions, or experiences with our community.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Submit Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            className="lg:col-span-2"
          >
            <div className="bg-primary/5 rounded-3xl p-6 border border-border/30 sticky top-24">
              <h3 className="text-xl font-bold text-primary mb-1">Leave a Comment</h3>
              <p className="text-sm text-muted-foreground mb-6">We read every message.</p>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-3 bg-accent/15 border border-accent/30 rounded-2xl px-4 py-3 mb-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <p className="text-sm font-medium text-primary">Thank you! Your comment has been posted.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-1.5">
                    Your Name <span className="text-accent">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Abebe Kebede"
                      className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 ${
                        errors.name ? "border-red-400" : "border-border/60 focus:border-primary/50"
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-primary mb-1.5">
                    Comment or Suggestion <span className="text-accent">*</span>
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your experience, feedback, or any suggestion for us…"
                    rows={5}
                    maxLength={1000}
                    className={`w-full px-4 py-3 text-sm rounded-xl border bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 resize-none ${
                      errors.message ? "border-red-400" : "border-border/60 focus:border-primary/50"
                    }`}
                  />
                  <div className="flex justify-between items-center mt-1">
                    {errors.message
                      ? <p className="text-xs text-red-500">{errors.message}</p>
                      : <span />}
                    <p className="text-xs text-muted-foreground ml-auto">{message.length}/1000</p>
                  </div>
                </div>

                {errors.general && (
                  <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-2">{errors.general}</p>
                )}

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full h-11 font-semibold"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" /> Posting…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" /> Post Comment
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Comments Feed */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse bg-primary/5 rounded-3xl h-28" />
                ))}
              </div>
            ) : comments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/8 flex items-center justify-center mb-4">
                  <MessageSquare className="w-8 h-8 text-primary/30" />
                </div>
                <p className="text-lg font-semibold text-primary mb-1">No comments yet</p>
                <p className="text-muted-foreground text-sm">Be the first to share your thoughts!</p>
              </motion.div>
            ) : (
              <>
                <div className="flex items-center gap-2 mb-6">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  <span className="text-sm font-semibold text-primary">
                    {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
                  </span>
                </div>

                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={stagger}
                  className="space-y-4"
                >
                  <AnimatePresence>
                    {visibleComments.map((c) => (
                      <motion.div
                        key={c.id}
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        layout
                      >
                        <Card className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl bg-primary/3">
                          <CardContent className="p-5">
                            <div className="flex items-start gap-3">
                              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                                {c.name.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                  <span className="font-bold text-primary text-sm">{c.name}</span>
                                  <span className="text-xs text-muted-foreground">{timeAgo(c.createdAt)}</span>
                                </div>
                                <p className="text-sm text-foreground leading-relaxed">{c.message}</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {comments.length > 4 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-6 text-center"
                  >
                    <Button
                      variant="outline"
                      className="rounded-full border-primary/30 text-primary hover:bg-primary/5"
                      onClick={() => setShowAll((v) => !v)}
                    >
                      <ChevronDown className={`w-4 h-4 mr-2 transition-transform ${showAll ? "rotate-180" : ""}`} />
                      {showAll ? "Show Less" : `Show ${comments.length - 4} More Comments`}
                    </Button>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
