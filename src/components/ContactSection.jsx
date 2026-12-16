import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitch,
  Twitter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import content from "@/data/portfolio.json";

const { contact } = content;
// "+1 (716) 256-4203" -> "+17162564203", the form a phone's dialer needs
const phoneDialable = contact.phone.replace(/[^\d+]/g, "");

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {contact.intro}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="space-y-8 md:p-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            {/* Contact rows with fixed icon column */}
            <div className="grid gap-6">
              {/* Email */}
              <div className="grid items-center gap-4" style={{ gridTemplateColumns: "3rem 1fr" }}>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="leading-tight">
                  <h4 className="font-medium">Email</h4>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="grid items-center gap-4" style={{ gridTemplateColumns: "3rem 1fr" }}>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div className="leading-tight">
                  <h4 className="font-medium">Phone</h4>
                  <a
                    href={`tel:${phoneDialable}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="grid items-center gap-4" style={{ gridTemplateColumns: "3rem 1fr" }}>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div className="leading-tight">
                  <h4 className="font-medium">Location</h4>
                  <span className="text-muted-foreground">{contact.location}</span>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="pt-8 flex flex-col items-center md:items-start">
              {/* <h4 className="font-medium mb-4 text-center">Connect With Me</h4> */}
              <div className="flex justify-center w-full">
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
                >
                  <Linkedin />
                </a>
                {/* Keep others commented if not used
                <a href="#" target="_blank" rel="noreferrer"><Twitter /></a>
                <a href="#" target="_blank" rel="noreferrer"><Instagram /></a>
                <a href="#" target="_blank" rel="noreferrer"><Twitch /></a>
                */}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          {/* <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
            

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Hello, I'd like to talk about..."
                  rows={4}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn("cosmic-button w-full flex items-center justify-center gap-2")}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  );
};