export default function Schedule() {
  const schedule = [
    { time: "09:00", title: "Registrazione e Welcome Coffee", duration: "30m" },
    { time: "09:30", title: "Opening Keynote - Microsoft Build", duration: "45m" },
    { time: "10:15", title: "Azure & Cloud Technologies", duration: "1h 15m" },
    { time: "11:30", title: "Coffee Break", duration: "15m" },
    { time: "11:45", title: "AI & Copilot Technologies", duration: "1h 15m" },
    { time: "13:00", title: "Networking Lunch", duration: "1h" },
    { time: "14:00", title: "Dev Track Sessions (parallele)", duration: "1.5h" },
    { time: "15:30", title: "Coffee Break", duration: "15m" },
    { time: "15:45", title: "Hands-on Lab (opzionale - posti limitati)", duration: "1h 15m" },
    { time: "17:00", title: "Closing & Networking", duration: "30m" },
  ];

  return (
    <section id="schedule" className="py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-light mb-12">Schedule</h2>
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
                <div className="text-sm text-gray-500">{item.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
