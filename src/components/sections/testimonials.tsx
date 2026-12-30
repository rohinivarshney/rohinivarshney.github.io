import { Quote } from "lucide-react";

export const Testimonials = () => (
  <section id="testimonials" className="relative py-24 sm:py-32">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Recruitment approach</p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight">
          Hiring with <span className="text-gradient italic">clarity & care</span>
        </h2>
      </div>
      <div className="glass-strong rounded-3xl p-8 sm:p-12 lg:p-16">
        <Quote className="h-10 w-10 text-primary mb-6" />
        <p className="font-display text-2xl sm:text-3xl leading-snug">
          A structured recruitment process should serve both the business and the candidate — with clear requirements, thoughtful sourcing, timely communication, and reliable follow-through.
        </p>
        <p className="text-sm text-muted-foreground mt-6">Rohini Varshney · Talent Acquisition Specialist</p>
      </div>
    </div>
  </section>
);