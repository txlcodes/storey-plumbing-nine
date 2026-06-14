const items = [
  "Water Heaters",
  "Sewer Line Replacement",
  "Sewer Cleaning",
  "Water Line Replacement",
  "Repairs & Maintenance",
  "24/7 Emergency Service",
  "Free Estimates",
  "Serving Greater Abilene",
];

export default function Marquee() {
  return (
    <div className="bg-grad-deep py-4 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="px-8 text-[13px] tracking-[0.16em] uppercase text-white/85">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          </div>
        ))}
      </div>
    </div>
  );
}
