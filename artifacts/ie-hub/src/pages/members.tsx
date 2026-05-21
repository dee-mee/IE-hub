import { Link } from "wouter";
import { Users, MessageSquare, Globe, FileUp, Bell, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  { icon: MessageSquare, title: "Discussion Forums", desc: "Participate in topics, threads and discussions with educators across Africa." },
  { icon: Globe, title: "Country & Thematic Groups", desc: "Join groups organized by country or thematic area such as Early Childhood, Higher Education, or Policy." },
  { icon: FileUp, title: "File Sharing", desc: "Upload and share resources, tools, and research with the community." },
  { icon: Bell, title: "Accessible Notifications", desc: "Stay informed with accessible, user-controlled notifications and preference settings." },
  { icon: Users, title: "Member Directory", desc: "Connect with other professionals in the disability-inclusive education space." },
  { icon: Shield, title: "Safe & Moderated", desc: "All content is moderated with strong safeguarding measures to protect all users." },
];

const STEPS = [
  "Complete the registration form with your professional details",
  "Verify your email address",
  "Your application is reviewed by the moderation team",
  "Upon approval, you receive full access to the Members Forum",
];

export default function Members() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-16" aria-labelledby="members-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 id="members-heading" className="text-3xl md:text-5xl font-serif font-bold mb-4">Members Forum</h1>
          <p className="text-secondary-foreground/80 text-lg leading-relaxed mb-8">
            A Community of Practice for educators, policymakers, disability organizations and practitioners advancing inclusive education across Africa. Connect, collaborate and learn together.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="button-register">
              Apply for Membership
            </Button>
            <Button size="lg" variant="outline" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10" data-testid="button-login">
              Member Login
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 container mx-auto px-4" aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-2">What You Get as a Member</h2>
        <p className="text-muted-foreground mb-8">Access a full suite of collaboration and learning tools</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card border rounded-xl p-6" role="listitem">
              <Icon className="w-8 h-8 text-primary mb-3" aria-hidden="true" />
              <h3 className="font-semibold text-secondary mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Registration process */}
      <section className="py-16 bg-muted/30" aria-labelledby="process-heading">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 id="process-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-2">How to Join</h2>
          <p className="text-muted-foreground mb-8">Membership is open to professionals working in inclusive education. Applications are reviewed by our moderation team.</p>
          <ol className="space-y-4" aria-label="Registration steps">
            {STEPS.map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm" aria-hidden="true">
                  {i + 1}
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm">{step}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 p-6 bg-card border rounded-xl">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-secondary mb-1">Accessibility Commitment</h3>
                <p className="text-sm text-muted-foreground">The Members Forum is fully accessible, designed to WCAG 2.2 Level AA standards. All features are operable by keyboard, compatible with screen readers, and usable with assistive technologies.</p>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Button size="lg" className="bg-primary text-primary-foreground" data-testid="button-apply">
              Apply for Membership
            </Button>
            <p className="text-xs text-muted-foreground mt-3">
              Already a member? <Link href="#" className="text-primary hover:underline">Log in here</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
