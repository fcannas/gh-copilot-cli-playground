export default function Schedule() {
  const schedule = [
    { time: "09:00", title: "Registrazione e Welcome Coffee", duration: "30m", speaker: "" },
    { time: "09:30", title: "Opening Keynote - Microsoft Build", duration: "45m", speaker: "Microsoft Reactor Team" },
    { time: "10:15", title: "Azure Fundamentals & Cloud Services", duration: "1h", speaker: "Azure Experts" },
    { time: "11:15", title: "Coffee Break & Networking", duration: "15m", speaker: "" },
    { time: "11:30", title: "AI & Copilot: The Future of Development", duration: "1h", speaker: "AI Specialists" },
    { time: "12:30", title: "Networking Lunch", duration: "1h", speaker: "" },
    { time: "13:30", title: "Dev Track Parallel Sessions", duration: "1.5h", speaker: "Various Speakers" },
    { time: "13:30", title: "  → Session A: Web Development with Next.js", duration: "", speaker: "" },
    { time: "13:30", title: "  → Session B: Azure DevOps & CI/CD", duration: "", speaker: "" },
    { time: "13:30", title: "  → Session C: Building with .NET 9", duration: "", speaker: "" },
    { time: "15:00", title: "Coffee Break", duration: "15m", speaker: "" },
    { time: "15:15", title: "Hands-on Lab (opzionale - posti limitati)", duration: "1h", speaker: "Technical Team" },
    { time: "16:15", title: "Demo & Live Coding Session", duration: "30m", speaker: "Microsoft Engineers" },
    { time: "16:45", title: "Q&A e Networking finale", duration: "45m", speaker: "" },
    { time: "17:30", title: "Closing Remarks", duration: "", speaker: "" },
  ];

  return (
    <section id="schedule" className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-light mb-12">Programma</h2>
        <div className="space-y-4">
          {schedule.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-8 pb-4 border-b border-gray-200 last:border-b-0"
            >
              <div className="min-w-[100px] font-light text-lg">
                {item.time}
              </div>
              <div className="flex-1">
                <div className="text-lg font-light">{item.title}</div>
                {item.speaker && (
                  <div className="text-sm text-gray-600 italic">{item.speaker}</div>
                )}
                {item.duration && (
                  <div className="text-sm text-gray-500">{item.duration}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
