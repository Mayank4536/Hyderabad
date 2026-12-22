import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import ProfileZ from "../../component/ProfilesZ";
import { motion } from "framer-motion";
import TopProfile from "../../component/TopProfile";

const Gachibowli = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  const services = [
    {
      name: "1 Hours Full Service",
      duration: "1 Hour",
      price: "₹4,000",
      description: "Book Sexy Call Girls in Hyderabad for Unforgettable Nights",
    },
    {
      name: "2 Hours service charges",
      duration: "2 Hours",
      price: "₹5,000",
      description: "Hyderabad Escorts | Naughty, Beautiful & Ready to Satisfy",
    },
    {
      name: "5-6 Hours Service Charges",
      duration: "5-6Hours",
      price: "₹7,000",
      description:
        "Sexy Escorts Hyderabad | Full Night Fun & Intimate Experience",
    },
    {
      name: "Full-Night Service Charges",
      duration: "Full Day, Full Night",
      price: "₹10,000",
      description:
        "Extended companionship for sightseeing, shopping and planned activities.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#090909] text-stone-100 selection:bg-amber-200 selection:text-black">
      {/* Hero Section */}
      <section className="border-b border-amber-100/10 bg-[radial-gradient(ellipse_at_top_right,#382b17,transparent_68%)]">
        <div className="mx-auto max-w-7xl px-5 pt-7 pb-12 sm:px-10 md:pb-20">
          {/* Breadcrumb */}
          <nav className="mb-10 text-sm text-stone-400 md:mb-16">
            <Link to="/" className="hover:text-amber-400">
              Home
            </Link>
            <span className="mx-2 text-amber-200/60">/</span>
            <Link to="/locations" className="hover:text-amber-400">
              Locations
            </Link>
            <span className="mx-2 text-amber-200/60">/</span>
            <span className="text-white">Gachibowli</span>
          </nav>

          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c581]">
              Hyderabad • Telangana
            </p>

            <h1 className="mb-7 font-serif text-4xl leading-tight tracking-tight text-stone-50 sm:text-5xl lg:text-6xl">
              Hyderabad Gachibowli Escort Agency |
              <span className="block mt-2 text-[#efd398]">
                Pure Sexuality, Complete Nude Service & Hardcore Satisfaction
              </span>
            </h1>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              In Gachibowli, the demand for high-quality nude escort services
              has grown rapidly among professionals, business travelers, and
              local clients who want more than ordinary companionship. Ordinary
              means clothes stay on. Ordinary means limits. Our service is the
              opposite. When you book one of our girls, she arrives ready to
              remove every piece of clothing. There is no teasing phase that
              stays half-dressed. Full nudity is the starting point. Soft, firm,
              large, or perfectly shaped breasts are completely exposed. Nipples
              are free to be touched, licked, sucked, and played with without
              any restriction. The stomach, waist, hips, and thighs are bare.
              The most private parts — the shaved or neatly trimmed pussy, the
              soft lips, the tight entrance, and the ass — are fully visible and
              available for your eyes, hands, mouth, and cock.Our escorts
              understand that true sexual satisfaction begins with visual and
              physical access to a completely naked body. They stand in front of
              you, turn slowly, bend, spread, and allow you to examine every
              curve. You can run your hands over their breasts, squeeze the soft
              flesh, pinch the nipples until they harden, slide your fingers
              down the smooth stomach, and reach between their legs to feel the
              warmth and wetness of their pussy. There is no resistance. They
              encourage it. Many of them become visibly aroused simply from
              being looked at and touched while completely nude.
            </p>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              The sexual services themselves are equally unrestricted. Oral sex
              is given with full enthusiasm. Your cock is taken deep into a
              warm, wet mouth. The tongue works the head, the shaft, and the
              balls. Some of our girls specialize in slow, teasing blowjobs that
              build intensity until you are throbbing. Others prefer deep,
              aggressive sucking that leaves saliva running down your shaft. You
              can hold their head, guide the pace, or simply lean back and
              receive. Cumming in the mouth is always allowed. Swallowing is
              available on request. Facials are welcomed by many of the girls
              who enjoy the feeling of hot cum on their face, lips, and breasts
              while they remain completely naked.Vaginal sex is offered in every
              position you desire. Missionary so you can watch her breasts
              bounce and look into her eyes while you thrust deep. Doggy style
              so you can grip her hips, watch her ass move, and enjoy the view
              of her pussy stretching around your cock. Cowgirl and reverse
              cowgirl so she can ride you, control the depth, and let you play
              with her breasts and clit while she moves. Standing, against the
              wall, on the edge of the bed, on a chair — every position is
              available. Our escorts are flexible, energetic, and focused on
              your pleasure. They moan, they talk dirty when asked, and they
              respond to your rhythm. If you want slow and deep, they match it.
              If you want hard and fast pounding, they take it and ask for more.
            </p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <a
                href="tel:+91 9155740236"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-amber-200 bg-[#ebcb88] text-stone-950 hover:bg-amber-100"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Contact Us
              </a>

              <a
                href="https://wa.link/lmgjjx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-amber-200 border border-emerald-300/30 bg-emerald-950 text-emerald-100 hover:bg-emerald-900"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
                </svg>
                WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-10 md:py-20">
        <div className="grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c581]">
              About the Area
            </p>

            <a href="https://www.4uescort.in/locations/gachibowli" className="hover:text-amber-400 transition">
              <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-5">
                Premium Nude Call Girls Gachibowli – Full Body Display,
                Unlimited Sex & Total Sexual Freedom
              </h2>
            </a>
          </div>

          <div className="space-y-5 text-stone-300 leading-8">
            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              लड़कियाँ अलग-अलग बॉडी टाइप्स और पर्सनैलिटीज में आती हैं ताकि
              अलग-अलग पसंद मैच हो सके। कुछ स्लिम होती हैं ऊँचे, सख्त ब्रेस्ट और
              टाइट, एथलेटिक गांड के साथ। कुछ भरी-पूरी, नरम बॉडी वाली होती हैं
              भारी ब्रेस्ट के साथ जो आपके हाथों में समा जाते हैं और चौड़े कूल्हे
              जो पकड़ने में परफेक्ट लगते हैं। स्किन टोन गोरी से लेकर गेहुँआ और
              सांवली तक। बाल लंबे सीधे, लहरदार या सेक्स के दौरान आसान एक्सेस के
              लिए बाँधे हुए। जो चीज उनमें कॉमन है वह है पूरी बुकिंग के दौरान
              पूरी तरह नग्न रहने और बिना बनावटी लिमिट्स के खुले, जोशीले सेक्सुअल
              एक्टिविटी में शामिल होने की इच्छा।
            </p>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              गचिबोली की लोकेशन आईटी और बिजनेस पार्क्स में काम करने वाले
              प्रोफेशनल्स के लिए सुविधाजनक बनाती है। लंबा दिन बिताने के बाद एक
              पूरी तरह नग्न एस्कॉर्ट के साथ प्राइवेट, पूरी तरह सेक्सुअल एनकाउंटर
              अरेंज करने की क्षमता स्ट्रेस रिलीफ और फिजिकल रिलीज का ताकतवर रूप
              प्रदान करती है। सुविधा, गोपनीयता, शारीरिक सुंदरता और बेरोकटोक
              सेक्सुअलिटी का कॉम्बिनेशन इस सर्विस को अलग बनाता है।
            </p>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              अगर आपकी जरूरत गचिबोली, हैदराबाद में असली फुल-न्यूडिटी एस्कॉर्ट
              सर्विस है — यानी लड़की पूरी मीटिंग के दौरान नग्न रहे और खुले,
              जोशीले सेक्स में शामिल हो — तो यह अनुभव आपके लिए डिजाइन किया गया
              है। पूरी एक्सपोजर। पूरी पहुँच। आपकी सेक्सुअल संतुष्टि पर पूरा
              फोकस। साफ अपेक्षाओं के साथ बुक करें और बिल्कुल वही पाएँ जो वादा
              किया गया था: एक राजी, खूबसूरत औरत जो पूरी तरह स्ट्रिप करेगी, बिना
              झिझक अपनी बॉडी पेश करेगी और ऊर्जा और ध्यान के साथ चुदाई करेगी जब
              तक आप पूरी तरह संतुष्ट न हो जाएँ।
            </p>
          </div>
        </div>
      </section>

      {/* Profiles Component */}
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-10">
        <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-8">Featured Profiles</h2>

        <ProfileZ />
      </section>

      {/* Services */}
      <section id="services" className="border-y border-amber-100/10 bg-[#100f0d]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10 md:py-20">
          <div className="mb-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c581]">
              Our Offerings
            </p>

            <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-5">
              Companion Service Options
            </h2>

            <p className="text-gray-400 leading-7">
              Premium Sexy Escorts in Hyderabad – Discreet & Satisfying
              Companionship
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.name}
                className="flex flex-col rounded-2xl border border-amber-100/15 bg-gradient-to-br from-[#201d17] to-[#101010] p-5 transition-colors hover:border-amber-200/50 sm:p-8"
              >
                <p className="mb-4 text-xs font-medium tracking-wide text-amber-200">
                  SERVICE 0{index + 1}
                </p>

                <h3 className="mb-3 font-serif text-2xl text-white sm:text-3xl">{service.name}</h3>

                <p className="mb-7 leading-7 text-stone-300">
                  {service.description}
                </p>

                <div
                  className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-amber-100/15 pt-5"
                >
                  <div>
                    <p className="mb-1 text-xs text-stone-400">Duration</p>
                    <p className="font-medium">{service.duration}</p>
                  </div>

                  <div className="text-right">
                    <p className="mb-1 text-xs text-stone-400">Indicative Price</p>
                    <p className="text-2xl font-semibold tabular-nums text-[#efd398]">
                      {service.price}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TopProfile />

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-5 py-12 sm:px-10 md:py-20">
        <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-4 text-center">
          Hyderabad Price List
        </h2>

        <p className="text-gray-400 text-center mb-10">
          Illustrative pricing for non-sexual companionship.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-amber-100/15 bg-stone-950">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-[#262117] text-amber-100">
              <tr>
                <th className="px-2 py-4 sm:px-6">Service</th>
                <th className="px-2 py-4 sm:px-6">Duration</th>
                <th className="px-2 py-4 sm:px-6 text-right">Price</th>
              </tr>
            </thead>

            <tbody>
              {services.map((service) => (
                <tr key={service.name} className="border-t border-white/10 hover:bg-white/5">
                  <td className="px-2 py-4 sm:px-6">{service.name}</td>
                  <td className="px-2 py-4 sm:px-6 text-gray-400">{service.duration}</td>
                  <td className="px-2 py-4 sm:px-6 text-right text-amber-200 tabular-nums font-bold">
                    {service.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm leading-6 text-stone-400">
          Rates are illustrative examples. Confirm actual pricing and
          availability before making arrangements.
        </p>
      </section>

      {/* Booking Information */}
      <section className="border-y border-amber-100/10 bg-[#100f0d]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10 md:py-20">
          <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-8">Booking Information</h2>

          <div className="grid gap-x-12 md:grid-cols-2">
            {[
              "Confirm service details and duration in advance.",
              "Discuss the complete price before confirming.",
              "Respect personal boundaries and consent.",
              "Ensure all arrangements are lawful and voluntary.",
            ].map((item, index) => (
              <div
                key={index}
                className="flex gap-4 border-b border-white/10 py-5 leading-7"
              >
                <span className="text-lg text-amber-200">✓</span>
                <p className="text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
        <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-5">
          Explore More Hyderabad Locations
        </h2>

        <p className="text-gray-400 leading-7 mb-8">
          Browse our location directory to explore more neighbourhood
          information across Hyderabad.
        </p>

        <Link
          to="/locations"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-amber-200 bg-[#ebcb88] text-stone-950 hover:bg-amber-100"
        >
          Explore All Locations
        </Link>
      </section>
    </main>
  );
};

export default Gachibowli;
