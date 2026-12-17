import React from "react";

const Areas = () => {
  // List of Nagpur local areas
  const areas = [
    { name: "Jubilee Hills", href: "https://www.4uescort.in/" },
    { name: "Amberpet", href: "https://www.4uescort.in/" },
    { name: "Hitech City", href: "https://www.4uescort.in/" },
    { name: "Begumpet", href: "https://www.4uescort.in/" },
    { name: "Hussain Sagar", href: "https://www.4uescort.in/" },
    { name: "Kondapur", href: "https://www.4uescort.in/" },
    { name: "Manikonda", href: "https://www.4uescort.in/" },
    { name: "Gachibowli", href: "https://www.4uescort.in/" },
    { name: "Charminar", href: "https://www.4uescort.in/" },
    { name: "Musheerabad", href: "https://www.4uescort.in/" },
    { name: "Miyapur", href: "https://www.4uescort.in/" },
    { name: "Himayantnagar", href: "https://www.4uescort.in/" },
    { name: "Kukatpally", href: "https://www.4uescort.in/" },
    { name: "LB Nagar", href: "https://www.4uescort.in/" },
    { name: "Mallampet", href: "https://www.4uescort.in/" },
    { name: "Warangal highway", href: "https://www.4uescort.in/" },
    { name: "Bowrampet", href: "https://www.4uescort.in/" },
    { name: "Shaikpet", href: "https://www.4uescort.in/" },
    { name: "Secunderabad", href: "https://www.4uescort.in/" },
    { name: "Kollur", href: "https://www.4uescort.in/" },
    { name: "Narsapur", href: "https://www.4uescort.in/" },
    { name: "	Shahbaad", href: "https://www.4uescort.in/" },
    { name: "Dhoolpet", href: "https://www.4uescort.in/" },
    { name: "Jam Bagh", href: "https://www.4uescort.in/" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-gray-300 mb-6 text-center ">
        Popular Service Areas in Hyderabad
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {areas.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="px-4 py-2  text-white shadow-sm 
                       hover:bg-gray-100 hover:text-black hover:shadow-md
                       transition-all duration-200 ease-in-out
                       border border-gray-100 font-mono
                       text- md:text-base
                       focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            {item.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default Areas;
