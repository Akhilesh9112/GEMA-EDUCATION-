export default function WorkshopDetails() {
  const details = [
    ["👦 Age Group", "8-14 Years"],
    ["📅 Duration", "4 Weeks"],
    ["💻 Mode", "Online"],
    ["💰 Fee", "₹2999"],
    ["🚀 Start Date", "15 July 2026"],
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Workshop Details
        </h2>

        <div className="grid md:grid-cols-5 gap-6">
          {details.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-2xl p-6 text-center hover:-translate-y-2 transition"
            >
              <h3 className="font-bold text-lg mb-2">
                {item[0]}
              </h3>

              <p className="text-gray-600">
                {item[1]}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}