import { Users, Globe, Target, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const STEERING_COMMITTEE = [
  "Ministry of Education", "FIDA", "Help a Child (HaC)", "ADRA",
  "Humanity & Inclusion", "Lutheran World Federation (LWF)", "Kenya Society for Deaf Children (KSDC)",
  "Sense International", "United Disabled Persons of Kenya (UDPK)", "Free Pentecostal Fellowship of Kenya (FPFK)",
  "IAS Denmark", "DORCAS", "National Council for Persons with Disabilities (NCPWD)"
];

const COUNTRY_OFFICES = [
  { country: "Kenya", flag: "🇰🇪", language: "English / Swahili" },
  { country: "Uganda", flag: "🇺🇬", language: "English / Swahili" },
  { country: "Tanzania", flag: "🇹🇿", language: "English / Swahili" },
  { country: "Ethiopia", flag: "🇪🇹", language: "English" },
  { country: "Rwanda", flag: "🇷🇼", language: "French" },
  { country: "DRC", flag: "🇨🇩", language: "French" },
  { country: "Sudan", flag: "🇸🇩", language: "Arabic" },
  { country: "South Sudan", flag: "🇸🇸", language: "English" },
  { country: "Chad", flag: "🇹🇩", language: "French" },
  { country: "Niger", flag: "🇳🇪", language: "French" },
  { country: "Somalia", flag: "🇸🇴", language: "Arabic" },
];

const TARGET_USERS = [
  { label: "Children with Disabilities", icon: "👧" },
  { label: "Teachers & Educational Staff", icon: "👩‍🏫" },
  { label: "Government Policymakers", icon: "🏛️" },
  { label: "OPDs, CSOs & FBOs", icon: "🤝" },
  { label: "Academic Institutions", icon: "🎓" },
  { label: "International Partners", icon: "🌍" },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground py-16 md:py-20" aria-labelledby="about-heading">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 id="about-heading" className="text-3xl md:text-5xl font-serif font-bold mb-4">
            About the IE Hub
          </h1>
          <p className="text-secondary-foreground/80 text-lg leading-relaxed">
            The Inclusive Education Hub for Africa is a continental digital infrastructure for disability-inclusive education, serving as a knowledge gateway, Community of Practice, and advocacy platform across Africa.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 container mx-auto px-4" aria-labelledby="mission-heading">
        <h2 id="mission-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-6">Our Mission</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed space-y-4">
            <p>
              The IE Hub was established to address critical gaps in policy implementation, limited technical capacity, fragmented stakeholder engagement, and the absence of a centralized platform for knowledge exchange and advocacy on inclusive education across Africa.
            </p>
            <p>
              Hosted by LM International's Regional Hub Africa in Nairobi, Kenya, the platform brings together a diverse coalition of stakeholders — government institutions, organisations of persons with disabilities, civil society organisations, faith-based organisations, academic institutions, international partners, learners, teachers and other key education stakeholders.
            </p>
            <p>
              Together, we work to strengthen disability-inclusive education across the continent through coordination, innovation, knowledge sharing, advocacy, and capacity building through a Community of Practice model.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: BookOpen, label: "Knowledge Gateway", desc: "Centralized resources, research and policy materials" },
              { icon: Users, label: "Community of Practice", desc: "Peer learning and collaboration across Africa" },
              { icon: Target, label: "Policy Advocacy", desc: "Amplifying inclusive education across the continent" },
              { icon: Globe, label: "Capacity Building", desc: "Training, resources and peer learning" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-card border rounded-xl p-4">
                <Icon className="w-6 h-6 text-primary mb-2" aria-hidden="true" />
                <h3 className="font-semibold text-sm text-secondary mb-1">{label}</h3>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steering Committee */}
      <section className="py-16 bg-muted/30" aria-labelledby="steering-heading">
        <div className="container mx-auto px-4">
          <h2 id="steering-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-2">Steering Committee</h2>
          <p className="text-muted-foreground mb-8">13 organizations guiding the IE Hub's strategic direction</p>
          <div className="flex flex-wrap gap-3" role="list">
            {STEERING_COMMITTEE.map((org) => (
              <div key={org} role="listitem">
                <Badge variant="outline" className="text-sm py-1.5 px-3 border-secondary/20 text-secondary">{org}</Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Country Offices */}
      <section className="py-16 container mx-auto px-4" aria-labelledby="offices-heading">
        <h2 id="offices-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-2">LM International Country Offices</h2>
        <p className="text-muted-foreground mb-8">Active in 11 countries across Africa</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4" role="list">
          {COUNTRY_OFFICES.map(({ country, flag, language }) => (
            <div key={country} className="bg-card border rounded-xl p-4 text-center hover:shadow-sm transition-shadow" role="listitem">
              <div className="text-3xl mb-2" aria-hidden="true">{flag}</div>
              <div className="font-semibold text-sm text-secondary">{country}</div>
              <div className="text-xs text-muted-foreground mt-1">{language}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-muted/30" aria-labelledby="users-heading">
        <div className="container mx-auto px-4">
          <h2 id="users-heading" className="text-2xl md:text-3xl font-serif font-bold text-secondary mb-2">Who We Serve</h2>
          <p className="text-muted-foreground mb-8">The IE Hub is built for everyone working towards inclusive education in Africa</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" role="list">
            {TARGET_USERS.map(({ label, icon }) => (
              <div key={label} className="bg-card border rounded-xl p-4 text-center" role="listitem">
                <div className="text-3xl mb-2" aria-hidden="true">{icon}</div>
                <p className="text-sm font-medium text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
