import Layout from "@/components/cn-college/Layout";
import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const campusContacts = [
  { name: "Main Campus", address: "123 University Avenue, Academic City, State 10001", phone: "+1 (800) 123-4567", email: "main@globaluniversity.edu" },
  { name: "North Campus", address: "456 Scholar Road, North District, State 20002", phone: "+1 (800) 234-5678", email: "north@globaluniversity.edu" },
  { name: "South Campus", address: "789 Knowledge Park, South City, State 30003", phone: "+1 (800) 345-6789", email: "south@globaluniversity.edu" },
  { name: "City Campus", address: "101 Metro Center, Downtown, State 40004", phone: "+1 (800) 456-7890", email: "city@globaluniversity.edu" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <Layout>
      <section className="relative h-64 bg-primary-gradient flex items-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">Contact Us</h1>
          <p className="text-primary-foreground/80 mt-2">Home / Contact</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="section-title">Get In Touch</h2>
              {submitted ? (
                <div className="bg-secondary border rounded-lg p-6 text-foreground">
                  <p className="font-semibold">Thank you for your message!</p>
                  <p className="text-sm mt-1">We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input required placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                    <input required type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                    <select className="w-full px-4 py-3 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent">
                      <option value="">Select Campus</option>
                      {campusContacts.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                  <input placeholder="Subject" className="w-full px-4 py-3 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <textarea required rows={5} placeholder="Your Message" className="w-full px-4 py-3 rounded-lg border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none" />
                  <button type="submit" className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold text-sm hover:bg-accent-dark transition-colors flex items-center gap-2">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div>
              <h2 className="section-title">Find Us</h2>
              <div className="rounded-lg overflow-hidden border h-64 mb-6 bg-muted flex items-center justify-center text-muted-foreground">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d-122.4194154!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjciTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  title="University Location"
                />
              </div>

              <div className="space-y-4">
                {campusContacts.map((c, i) => (
                  <div key={i} className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold text-foreground text-sm">{c.name}</h4>
                    <div className="mt-1 space-y-1 text-xs text-muted-foreground">
                      <p className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {c.address}</p>
                      <p className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> {c.phone}</p>
                      <p className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> {c.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
