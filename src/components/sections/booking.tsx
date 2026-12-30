import { Calendar, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContent } from "@/lib/content";

export const Booking = () => {
  const { contact } = useContent();
  return (
    <section id="booking" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto glass-strong rounded-3xl p-8 sm:p-12 text-center">
          <div className="grid h-16 w-16 mx-auto place-items-center rounded-2xl bg-gradient-primary text-primary-foreground mb-6 shadow-glow">
            <Calendar className="h-7 w-7" />
          </div>
          <p className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Get in touch</p>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight mb-5">
            Let's discuss your <span className="text-gradient italic">hiring needs</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            For recruitment opportunities, staffing requirements, or professional collaboration, reach out by email.
          </p>
          <Button asChild size="lg" className="rounded-full bg-gradient-primary hover:opacity-90 shadow-glow">
            <a href={`mailto:${contact.email}?subject=${encodeURIComponent("Recruitment enquiry")}`}>
              <Mail className="mr-2 h-4 w-4" /> Email Rohini
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};