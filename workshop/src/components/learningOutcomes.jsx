export default function LearningOutcomes() {
  const outcomes = [
    {
      icon: "🤖",
      title: "Introduction to AI",
      desc: "Learn how Artificial Intelligence works in real life."
    },
    {
      icon: "⚙️",
      title: "Robotics Fundamentals",
      desc: "Understand sensors, motors and robot components."
    },
    {
      icon: "🧠",
      title: "Problem Solving",
      desc: "Develop logical thinking and analytical skills."
    },
    {
      icon: "💻",
      title: "Coding Basics",
      desc: "Write beginner-friendly code and understand programming."
    },
    {
      icon: "🚀",
      title: "Build Real Projects",
      desc: "Create hands-on projects and showcase your skills."
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        
        <h2 className="text-4xl font-bold text-center mb-12">
          Learning Outcomes
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {outcomes.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all"
            >
              <div className="text-4xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}