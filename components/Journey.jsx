"use client";

const journey = [
  {
    heading: "Currently Learning",
    text: "React",
  },
  {
    heading: "Comfortable With",
    text: "JavaScript, Python, Node.js, Flask",
  },
  {
    heading: "Next Goals",
    text: "NextJS, TypeScript",
  },
  {
    heading: "Long term vision",
    text: "Fullstack, AI/ML, Web3",
  },
];

const Journey = () => {
  return (
    <section >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 text-center sm:text-left lg:text-left gap-6">
        {journey.map((item, index) => {
          return (
            <div key={index} className="pb-4">
              <div >{item.heading}</div>
              <div className="text-xl xl:text-2xl font-extrabold">{item.text}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Journey;
