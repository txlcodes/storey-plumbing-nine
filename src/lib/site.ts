export const site = {
  name: "Storey Plumbing",
  phone: "(325) 268-7568",
  phoneHref: "tel:+13252687568",
  address: "1215 E South 11th St, B 103, Abilene, TX 79602",
  mapsHref: "https://maps.google.com/?q=1215+E+South+11th+St+Abilene+TX+79602",
  region: "Greater Abilene, TX",
  hours: "24/7 Emergency Service",
  tagline: "If I can't fix it, it can't be fixed!",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Service Area", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export type Service = {
  title: string;
  desc: string;
  icon: string;
  img: string;
};

export const services: Service[] = [
  {
    title: "Water Heater Repair",
    desc: "Fast repair and replacement of tank and tankless water heaters — so your hot water is back before you know it.",
    icon: "Flame",
    img: "/images/waterheater.jpg",
  },
  {
    title: "Sewer Line Replacement",
    desc: "Damaged or collapsed sewer lines located and replaced right — protecting your home and your yard.",
    icon: "Pipette",
    img: "/images/sewer.jpg",
  },
  {
    title: "Sewer Cleaning",
    desc: "Backed-up or sluggish sewer lines cleared thoroughly with professional equipment and a camera check.",
    icon: "Waves",
    img: "/images/drain.jpg",
  },
  {
    title: "Water Line Replacement",
    desc: "Leaking or aging water lines replaced to keep clean water flowing safely throughout your property.",
    icon: "Droplets",
    img: "/images/repair.jpg",
  },
  {
    title: "Repairs & Maintenance",
    desc: "From a dripping faucet to routine upkeep — the minor repairs that keep your plumbing trouble-free.",
    icon: "Wrench",
    img: "/images/bath.jpg",
  },
  {
    title: "Commercial & Residential",
    desc: "Full plumbing contracting for homes and businesses across the greater Abilene area — no job too big or small.",
    icon: "Building2",
    img: "/images/home.jpg",
  },
];

export const reasons = [
  {
    title: "Treated Like a Neighbor",
    desc: "We take the time to understand exactly what you need — because to us, every customer is a neighbor, not a number.",
    icon: "Heart",
  },
  {
    title: "Work Guaranteed",
    desc: "We stand behind every job. If it's not right, we make it right — that's the Storey promise.",
    icon: "ShieldCheck",
  },
  {
    title: "Free Estimates",
    desc: "Know the cost before we start. Honest, upfront estimates with no surprises and no obligation.",
    icon: "ClipboardCheck",
  },
  {
    title: "Senior & Military Discounts",
    desc: "We proudly support our seniors and our troops with special discounts as a thank-you for all they've given.",
    icon: "BadgePercent",
  },
];

export const stats = [
  { value: "24/7", label: "Emergency Service" },
  { value: "100%", label: "Work Guaranteed" },
  { value: "Free", label: "Estimates" },
  { value: "Abilene", label: "Born & Based" },
];

export const steps = [
  {
    step: "01",
    title: "Give Us a Call",
    desc: "Reach a friendly voice at (325) 268-7568 — 24/7 for emergencies. Tell us what's going on.",
  },
  {
    step: "02",
    title: "Free Estimate",
    desc: "We come out, diagnose the issue, and give you an honest, upfront price before any work begins.",
  },
  {
    step: "03",
    title: "We Fix It Right",
    desc: "Quality workmanship from a plumber who treats your home with respect — and gets it done.",
  },
  {
    step: "04",
    title: "Guaranteed",
    desc: "Every job is backed by our guarantee. If we can't fix it, it can't be fixed.",
  },
];

export const testimonials = [
  {
    name: "Donna H.",
    area: "Abilene, TX",
    text: "Our water heater went out on a Sunday and Storey was here that afternoon. Honest price, friendly, and fixed it fast. They really do treat you like a neighbor.",
  },
  {
    name: "Ray M.",
    area: "Wylie, TX",
    text: "Had a sewer line replaced. They explained everything, gave a fair free estimate, and the work was top-notch. Appreciated the military discount too.",
  },
  {
    name: "Carol T.",
    area: "Buffalo Gap, TX",
    text: "Reliable, respectful, and they stand behind their work. Storey Plumbing is the only plumber we call now. Highly recommend to anyone in Abilene.",
  },
];

export const areas = [
  "Abilene",
  "Wylie",
  "Buffalo Gap",
  "Tye",
  "Tuscola",
  "Merkel",
  "Clyde",
  "Potosi",
  "Hamby",
  "Greater Taylor County",
];

export const faqs = [
  {
    q: "Do you offer 24/7 emergency service?",
    a: "Yes. Plumbing emergencies don't wait for business hours, and neither do we. Call (325) 268-7568 any time, day or night, for emergency plumbing repair across the greater Abilene area.",
  },
  {
    q: "Are estimates really free?",
    a: "Absolutely. We provide free, honest estimates with no obligation, so you know exactly what to expect before any work begins.",
  },
  {
    q: "Do you offer any discounts?",
    a: "We do — we proudly offer senior and military discounts as a thank-you to those who've given so much. Just mention it when you call.",
  },
  {
    q: "Do you handle both homes and businesses?",
    a: "Yes. Storey Plumbing provides both commercial and residential plumbing contracting — from a minor faucet repair to a full sewer line replacement. No job is too big or too small.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve the greater Abilene, TX area and surrounding communities including Wylie, Buffalo Gap, Tye, Tuscola, Merkel, Clyde and the rest of Taylor County.",
  },
];
