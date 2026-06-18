export default function Schedule() {
  const schedule = [
    { time: "09:00", title: "Registration & Coffee", duration: "1h" },
    { time: "10:00", title: "Opening Keynote", duration: "30m" },
    { time: "10:30", title: "Workshop Sessions", duration: "2h" },
    { time: "12:30", title: "Lunch Break", duration: "1h" },
    { time: "13:30", title: "Hands-on Building", duration: "2.5h" },
    { time: "16:00", title: "Demo & Presentations", duration: "1h" },
    { time: "17:00", title: "Closing Remarks", duration: "30m" },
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
