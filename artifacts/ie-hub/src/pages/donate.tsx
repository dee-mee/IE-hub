import { Heart, BookOpen, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const IMPACT_AREAS = [
  { icon: BookOpen, title: "Resource Development", desc: "Fund the creation and translation of accessible teaching materials in all 5 languages." },
  { icon: Users, title: "Capacity Building", desc: "Support training programs for educators working with children with disabilities." },
  { icon: Globe, title: "Platform Sustainability", desc: "Keep the IE Hub free and accessible to all stakeholders across Africa." },
  { icon: Heart, title: "Community Support", desc: "Enable OPDs and disability organizations to participate fully in the platform." },
];

export default function Donate() {
  return (
    <div>
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-16" aria-labelledby="donate-heading">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <Heart className="w-12 h-12 mx-auto mb-6 opacity-80" aria-hidden="true" />
          <h1 id="donate-heading" className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Support Inclusive Education
          </h1>
          <p className="text-primary-foreground/80 text-lg leading-relaxed">
            Your support helps ensure that every child with a disability in Africa has access to quality, inclusive education. The IE Hub is free for all stakeholders — your donation keeps it that way.
          </p>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4" aria-labelledby="impact-heading">
        <h2 id="impact-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary text-center mb-2">Your Impact</h2>
        <p className="text-muted-foreground text-center mb-10">Every contribution advances inclusive education across Africa</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12" role="list">
          {IMPACT_AREAS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card border rounded-xl p-6" role="listitem">
              <Icon className="w-8 h-8 text-primary mb-3" aria-hidden="true" />
              <h3 className="font-semibold text-secondary mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-card border rounded-2xl p-8 max-w-xl mx-auto text-center">
          <h2 className="text-xl font-serif font-bold text-secondary mb-4">Make a Donation</h2>
          <p className="text-muted-foreground text-sm mb-6">
            To make a donation or discuss partnership and funding opportunities, please contact the LM International team directly.
          </p>
          <div className="space-y-3">
            <Button asChild className="w-full" size="lg">
              <a href="mailto:kenya.procurement@lminternational.org" data-testid="link-donate-email">
                Contact Us to Donate
              </a>
            </Button>
            <p className="text-xs text-muted-foreground">
              LM International (Läkarmissionen) is a registered international organization based in Sweden.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
