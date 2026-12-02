/**
 * Policy copy for the demo. Written to read like a real Indian resort's policies,
 * but Aranya is fictional and none of this is legal advice.
 */

export type Block = string | { list: string[] } | { table: [string, string][] }

export interface PolicySection {
  id: string
  title: string
  body: Block[]
}

export interface Policy {
  slug: "privacy" | "terms" | "cancellation"
  label: string
  title: string
  intro: string
  sections: PolicySection[]
}

export const LAST_UPDATED = "3 Nov 2026"

export const POLICIES: Policy[] = [
  {
    slug: "privacy",
    label: "Privacy",
    title: "Privacy policy",
    intro:
      "What we collect when you book or write to us, why we need it, and how you can see, correct or delete it. We follow the Digital Personal Data Protection Act, 2023.",
    sections: [
      {
        id: "who-we-are",
        title: "Who we are",
        body: [
          "Aranya Retreats LLP runs Aranya, Plot 14, Kurdugad Ridge, Mulshi, Pune district, Maharashtra 412108. Under the Digital Personal Data Protection Act, 2023 (DPDP Act) we are the Data Fiduciary for the personal data you share with us.",
          "Our Grievance Officer is Sameer Joshi. You can reach him at privacy@aranya-retreat.in or by post at the address above. We acknowledge every request within 48 hours.",
        ],
      },
      {
        id: "what-we-collect",
        title: "What we collect",
        body: [
          "We only ask for what we need to host you well:",
          {
            list: [
              "Your name, email, mobile number and billing address when you book or create an account.",
              "Government photo ID at arrival, as required by the Maharashtra police for every guest above 18.",
              "Dietary needs, allergies and celebrations you choose to tell us about.",
              "Payment details, which are handled by our payment partner. We never see or store your full card number.",
              "Basic device and usage data on this website, such as pages viewed, to keep the site fast and secure.",
            ],
          },
        ],
      },
      {
        id: "how-we-use-it",
        title: "How we use it",
        body: [
          "We use your data to confirm and manage your stay, prepare your villa, issue GST invoices, meet legal duties and answer your messages. With your separate consent, we may send up to one email a month about seasonal stays. You can withdraw that consent at any time with one click.",
          "We do not sell or rent your data, and we do not use it to train advertising models.",
        ],
      },
      {
        id: "sharing",
        title: "Who we share it with",
        body: [
          "Only with partners who help us run your stay, each bound by a written contract:",
          {
            table: [
              ["Payment gateway", "To process card and UPI payments"],
              ["Email provider", "To send booking confirmations"],
              ["Local police (Form C)", "Required by law for foreign nationals"],
              ["Our accountants", "For GST filing and audits"],
            ],
          },
        ],
      },
      {
        id: "retention",
        title: "How long we keep it",
        body: [
          "Booking and invoice records are kept for 8 years, as the GST and Income Tax rules require. ID copies are deleted 180 days after checkout. Marketing preferences are kept until you withdraw consent.",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        body: [
          "Under the DPDP Act you can ask us to show you the data we hold, correct it, erase it, or name someone to act for you. You can also complain to the Data Protection Board of India if we do not resolve your concern within 30 days.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies and this demo",
        body: [
          "This website uses only essential browser storage to remember your session and bookings. In this demo, your account and bookings never leave your browser and are cleared when you clear site data.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    label: "Terms",
    title: "Terms of stay",
    intro:
      "The house rules and booking terms that apply to every stay at Aranya. They are short on purpose. If anything is unclear, call us before you book.",
    sections: [
      {
        id: "booking",
        title: "Booking and payment",
        body: [
          "A booking is confirmed once we receive full payment and send a confirmation email with your booking reference. Prices are per villa per night and include breakfast for the stated number of guests.",
          "Room tariffs above ₹7,500 per night attract GST at 18%, shown separately on your invoice. Add ons such as spa rituals and transfers are billed at checkout.",
        ],
      },
      {
        id: "check-in",
        title: "Check in and checkout",
        body: [
          {
            table: [
              ["Check in", "From 2:00 pm"],
              ["Checkout", "By 11:00 am"],
              ["Early check in", "₹3,200, subject to availability"],
              ["Late checkout until 4 pm", "50% of one night's rate"],
            ],
          },
          "Every adult guest must show a valid government photo ID at arrival. Foreign nationals need a passport and valid visa.",
        ],
      },
      {
        id: "guests",
        title: "Guests and children",
        body: [
          "Children above 6 are welcome in every villa. Children under 6 can stay in the Pool House only. Each villa has a fixed maximum number of guests for safety on the cliff decks, and we cannot add extra beds beyond it.",
        ],
      },
      {
        id: "house-rules",
        title: "House rules",
        body: [
          {
            list: [
              "Quiet hours run from 10 pm to 7 am, so everyone can hear the forest.",
              "Smoking is allowed only at the two marked fire pits. A ₹15,000 deep cleaning fee applies to smoking indoors.",
              "Please do not feed wildlife, including the bonnet macaques that visit the pool.",
              "Drones need written permission because the ridge is a nesting area.",
              "Dogs are welcome in the Forest Suite and Pool House for ₹1,500 per night.",
            ],
          },
        ],
      },
      {
        id: "liability",
        title: "Safety and liability",
        body: [
          "Treks, swims and forest walks carry natural risks. Please follow your guide's instructions and declare health conditions before activities. We are not responsible for valuables left outside the villa safe.",
        ],
      },
      {
        id: "law",
        title: "Governing law",
        body: [
          "These terms are governed by the laws of India. Any dispute will be heard by the courts of Pune, Maharashtra.",
        ],
      },
    ],
  },
  {
    slug: "cancellation",
    label: "Cancellation",
    title: "Cancellation policy",
    intro:
      "Plans change. Here is exactly how much you get back if you cancel, counted from 2 pm on your arrival day.",
    sections: [
      {
        id: "refund-table",
        title: "Refunds at a glance",
        body: [
          {
            table: [
              ["14 days or more before arrival", "Full refund"],
              ["Between 14 days and 72 hours", "50% refund"],
              ["Within 72 hours of arrival", "No refund"],
              ["No show", "No refund"],
            ],
          },
          "Refunds go back to the original payment method within 5 to 7 working days. GST is refunded in the same proportion as the tariff.",
        ],
      },
      {
        id: "how-to-cancel",
        title: "How to cancel",
        body: [
          "Sign in and open My bookings, then choose Cancel booking. You can also email stay@aranya-retreat.in with your booking reference. The time we receive your request is the time we use to work out the refund.",
        ],
      },
      {
        id: "changing-dates",
        title: "Changing your dates",
        body: [
          "You can move your stay once, free of charge, if you tell us at least 7 days before arrival and the new dates fall within 6 months. Any difference in tariff is charged or refunded.",
        ],
      },
      {
        id: "monsoon",
        title: "Monsoon road closures",
        body: [
          "Between June and September, heavy rain sometimes closes the Tamhini ghat road. If the district administration or the police close the road on your arrival day, you can choose a full refund or a free move to any dates in the next 12 months, whatever the notice period.",
          "We will call you by 9 am on the day if we hear of a closure. Our own weather advisory does not count as a closure.",
        ],
      },
      {
        id: "events",
        title: "Weddings and group bookings",
        body: [
          "Bookings of 5 or more villas, weddings and corporate retreats have their own schedule, set out in the event contract. Usually 25% of the total becomes non refundable 60 days before the event.",
        ],
      },
      {
        id: "our-cancellation",
        title: "If we have to cancel",
        body: [
          "In the rare case that we cannot host you, for example after a storm damages a villa, you get a full refund within 48 hours, and we will help you find a comparable stay nearby.",
        ],
      },
    ],
  },
]
