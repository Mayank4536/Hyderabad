import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import ProfileZ from "../../component/ProfilesZ";
import { motion } from "framer-motion";
import TopProfile from "../../component/TopProfile";

const Shaikpet = () => {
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
            <span className="text-white">Shaikpet</span>
          </nav>

          <div className="max-w-4xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#e6c581]">
              Hyderabad • Telangana
            </p>

            <h1 className="mb-7 font-serif text-4xl leading-tight tracking-tight text-stone-50 sm:text-5xl lg:text-6xl">
              Shaikpet Escorts Offering Full Naked Service, Cum-
              <span className="block mt-2 text-[#efd398]">
                Covered Tits, Anal & Nonstop Fucking
              </span>
            </h1>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              Craving pure, unfiltered sexual heat in Shaikpet, Hyderabad? Our
              Shaikpet escorts deliver exactly that — complete nudity and raw
              fucking without any holding back. These independent girls arrive
              ready to strip everything off the moment the door closes. No
              half-covered teasing, no slow undressing games. They stand fully
              naked in front of you, breasts out, nipples hard, shaved or
              lightly trimmed pussy on full display, and thick asses ready to be
              spread and used.
            </p>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              Shaikpet escorts here are open to almost every sexual demand. Deep
              throat, long slow pussy licking, finger fucking until she is
              dripping, oil-slicked body slides that turn into full penetration,
              light to intense anal, cum on face, cum on tits, creampie, and
              multiple rounds. You can ask for lingerie that comes off in
              seconds or pure naked service from the first minute. They know how
              to keep a man hard for hours using their mouth, hands, breasts and
              tight holes, and they do not rush.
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

            <a href="https://www.4uescort.in/locations/shaikpet" className="hover:text-amber-400 transition">
              <h2 className="font-serif text-3xl tracking-tight text-[#fff4dc] md:text-4xl mb-5">
                Real Shaikpet Independent Girls for Complete Nudity, Pussy
                Stretching & Rough Sex Sessions
              </h2>
            </a>
          </div>

          <div className="space-y-5 text-stone-300 leading-8">
            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              सोचो, एक शैकपेट लड़की पूरी नंगी होकर घुटनों पर बैठ जाती है और
              तुम्हारा लंड गले तक ले लेती है, जब तक थूक उसके सीने पर न बहने लगे।
              वो सिर पकड़कर मुँह चोदने देती है, फिर ऊपर चढ़कर अपनी गीली चुत को
              लंड पर रगड़ती है जबकि तुम उसके स्तन उछलते देखते हो। बिस्तर पर
              झुकाकर या दीवार से सटाकर पीछे से जोर-जोर से मारना इन लड़कियों को
              बहुत पसंद है। पूरी मीटिंग के दौरान ये पूरी नंगी ही रहती हैं — सेशन
              खत्म होने तक कपड़े वापस नहीं पहनतीं।
            </p>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              शैकपेट की ये एस्कॉर्ट्स लगभग हर सेक्सुअल डिमांड के लिए खुली हैं।
              डीप थ्रोट, लंबी चुत चाटना, उंगलियों से तब तक फक्कना जब तक चुत
              टपकने न लगे, ऑयल लगाकर नग्न बॉडी स्लाइड जो चुदाई में बदल जाए,
              हल्के से लेकर जोरदार एनल, चेहरे पर वीर्य, स्तनों पर वीर्य,
              क्रीमपाई और कई राउंड। लिंगेरी पहनकर आना या शुरू से ही पूरी नंगी
              रहना — तुम्हारी मर्जी। ये लड़कियाँ मुँह, हाथ, स्तन और टाइट जगहों
              से घंटों तक लंड खड़ा रखती हैं और जल्दी नहीं करतीं।
            </p>

            <p className="mt-4 max-w-[74ch] text-[15px] leading-7 text-stone-300 sm:text-base sm:leading-8">
              एक घंटे की गंदी चुदाई हो या रातभर लगातार सेक्स — शैकपेट की ये
              लड़कियाँ उपलब्ध हैं। मीटिंग शैकपेट, फिल्म नगर और आसपास के हैदराबाद
              इलाकों में पूरी डिसक्रीट तरीके से होती है। कोई नाटक नहीं, कोई
              बेकार बात नहीं — सिर्फ एक पूरी नंगी बॉडी जो तुम जैसे चाहो वैसे
              इस्तेमाल के लिए तैयार हो। अगर पूरी नंगी लड़की को अपने लंड पर उछलते
              देखने, गीली त्वचा की आवाज सुनने और खुद को उसके अंदर या ऊपर खाली
              करने का मन हो, तो अभी शैकपेट एस्कॉर्ट बुक करो। ये लड़कियाँ सिर्फ
              एक मकसद से हैं — नंगी रहकर तुम्हें तब तक जोर से चोदना जब तक तुम थक
              न जाओ। आज ही कॉल करो और शैकपेट, हैदराबाद में असली फुल-नग्नता और
              हाई-सेक्सुअलिटी सर्विस का मजा लो।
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
          Jubilee Hills Price List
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

export default Shaikpet;
