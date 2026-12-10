import { CONTACTS } from "@/lib/data";
import { PrimaryButton, SectionHeading } from "./ui";

const sharedBenefits = ["Priority booking", "Open Play access, including free tournament access"];
const primeBenefits = ["One extra court hour per month", "Welcome greeting on the signature LED"];

const individualPlans = [
  { name: "SVA Access", hours: 30, days: 60, early: "13,500,000", normal: "16,500,000", benefits: sharedBenefits },
  { name: "SVA Prime", hours: 50, days: 120, early: "22,500,000", normal: "27,500,000", benefits: [...sharedBenefits, ...primeBenefits] },
  {
    name: "SVA Elite", hours: 80, days: 180, early: "36,000,000", normal: "44,000,000",
    benefits: [
      ...sharedBenefits, ...primeBenefits, "Exclusive event access", "Exclusive merchandise",
      "Complimentary ball boy service", "One private DJ event with a 3-court, 3-hour booking",
    ],
  },
];

const corporatePlans = [
  {
    name: "Corporate Basic", members: 2, hours: 3, meeting: "One 2-hour meeting room session per month",
    benefits: ["Special member court rate", "Priority booking", "Company name on the corporate board", "Business gathering invitation"],
  },
  {
    name: "Corporate Plus", members: 5, hours: 5, meeting: "Two meeting room sessions per month (4 hours total)",
    benefits: ["Better member court rate", "Priority booking", "Free corporate tournament participation", "Corporate logo exposure", "Priority event invitations"],
  },
  {
    name: "Corporate Premium", members: 8, hours: 10, meeting: "Four meeting room sessions per month (8 hours total)",
    benefits: ["Best member court rate", "Highest booking priority", "Free corporate tournament to host or enter", "Corporate branding exposure", "Two private DJ events per year with a 3-court, 3-hour booking per event"],
  },
];

const foundingBenefits = [
  "10% court discount", "Food and drink discount", "Complimentary LED name display",
  "Exclusive member card", "Special merchandise",
];

function membershipInquiry(plan: string, question: string) {
  const message = encodeURIComponent(`Hi SVA Senayan, I'm interested in ${plan}. ${question}`);
  return `${CONTACTS[1].href}?text=${message}`;
}

function Benefits({ items }: { items: string[] }) {
  return <ul className="membership-benefits">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function MembershipSection() {
  return (
    <section id="membership" className="section section--cream" aria-labelledby="membership-title">
      <div className="container membership-content">
        <header className="membership-header">
          <SectionHeading
            id="membership-title"
            title={<>SVA <span className="serif">Membership.</span></>}
            intro="Compare court-hour packages for yourself or find a plan for your team."
          />
          <nav className="membership-nav" aria-label="Membership plans">
            <a href="#individual-plans">Individual</a>
            <a href="#corporate-plans">Corporate</a>
            <a href="#founding-member">Founding Member</a>
          </nav>
        </header>

        <section className="membership-group" aria-labelledby="individual-plans">
          <h3 id="individual-plans" className="membership-group-title">Individual plans</h3>
          <div className="membership-grid">
            {individualPlans.map((plan) => (
              <article key={plan.name} className="membership-card membership-card--individual">
                <h4>{plan.name}</h4>
                <dl className="membership-stats">
                  <div><dt>Court hours</dt><dd>{plan.hours}</dd></div>
                  <div><dt>Days valid</dt><dd>{plan.days}</dd></div>
                </dl>
                <dl className="membership-prices">
                  <div><dt>Standard rate</dt><dd>Rp{plan.normal}</dd></div>
                  <div><dt>Early offer*</dt><dd>Rp{plan.early}</dd></div>
                </dl>
                <Benefits items={plan.benefits} />
                <PrimaryButton href={membershipInquiry(plan.name, "Could you confirm availability, pricing and how to join?")} external icon>
                  Ask about {plan.name}
                </PrimaryButton>
              </article>
            ))}
          </div>
          <p className="membership-note">*Early offers are limited. Confirm availability and terms with the club.</p>
        </section>

        <section className="membership-group" aria-labelledby="corporate-plans">
          <h3 id="corporate-plans" className="membership-group-title">Corporate plans</h3>
          <div className="membership-grid">
            {corporatePlans.map((plan) => (
              <article key={plan.name} className="membership-card">
                <h4>{plan.name}</h4>
                <dl className="membership-stats">
                  <div><dt>Members</dt><dd>{plan.members}</dd></div>
                  <div><dt>Free court hours per month</dt><dd>{plan.hours}</dd></div>
                </dl>
                <Benefits items={[plan.meeting, "10% food and drink discount", ...plan.benefits]} />
                <PrimaryButton href={membershipInquiry(plan.name, "Could you send me a quote and the membership terms?")} external icon>
                  Get a quote <span className="visually-hidden">for {plan.name}</span>
                </PrimaryButton>
              </article>
            ))}
          </div>
        </section>

        <article className="membership-card membership-founding" aria-labelledby="founding-member">
          <div className="membership-group">
            <h3 id="founding-member" className="membership-group-title">Founding Member</h3>
            <p className="membership-founding-price">Rp4,500,000 <span>per year</span></p>
            <p className="membership-note">Limited-time program. Ask the club about availability and terms.</p>
            <PrimaryButton href={membershipInquiry("Founding Member", "Is the program still available, and how can I join?")} external icon>
              Ask about Founding Membership
            </PrimaryButton>
          </div>
          <Benefits items={foundingBenefits} />
        </article>
      </div>
    </section>
  );
}
