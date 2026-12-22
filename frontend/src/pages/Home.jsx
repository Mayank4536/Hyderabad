import React from "react";
import AutoSlider from "../component/AutoSlider";
import VideoSection from "../component/Video";
import PriceTable from "../component/PriceTable";
import FAQ from "../component/FAQ";
import MotionEffectsSection from "../component/MotionEffectSection";
import Button from "../component/Button";
import GoToTop from "../component/GoToTop/GoToTop";
import ImageGallery from "../component/ImageGallery";
import TopProfile from "../component/TopProfile";
import BestProfile from "../component/BestProfile";
import EscortProfile from "../component/EscortProfile";
import Areas from "../component/Areas";
import OurPolicy from "../component/OurPolicy";
import Map from "../component/Map/Map";
import { motion } from "framer-motion";
import ImageGalleryaa from "../component/ImageGalleryaa";
import AgeVerification from "../component/AgeVerification";
import { assets } from "../assets/assets";
import BookingSteps from "../component/BookingSteps";
import PremiumExperience from "../component/PremiumExperience";
import Profilea from "../component/Profilea";
import ProfileZ from "../component/ProfilesZ";
import Tags from "../component/Tags";

const Home = () => {
  return (
    <div className="hy-home">
      <style>{`
        .hy-home {
          background: #070707;
          display: flow-root;
        }

        .hy-home > .hy-story {
          --gold: #ebcd89;
          width: min(1170px, 94%);
          margin: clamp(24px, 5vw, 68px) auto;
          padding: clamp(18px, 5vw, 66px);
          box-sizing: border-box;
          border: 1px solid #393326;
          border-radius: 22px;
          background: radial-gradient(ellipse 730px 350px at 0 0, #211d15, transparent),
                      #101011;
          box-shadow: 0 18px 48px #0004;
        }

        .hy-story > h2,
        .hy-story > p {
          max-width: 850px;
          margin: 0 auto;
          padding: 0;
          overflow-wrap: anywhere;
        }

        .hy-story > h2,
        .hy-story > section h1 {
          font: 500 clamp(1.55rem, 3.2vw, 2.65rem)/1.22 Georgia, serif;
          color: #fff4dc;
          text-wrap: balance;
        }

        .hy-story > h2 {
          margin-bottom: 1.25rem;
        }

        .hy-story > h2:not(:first-child) {
          margin-top: clamp(36px, 5vw, 60px);
        }

        .hy-story > h2::before {
          content: "";
          display: block;
          width: 64px;
          height: 2px;
          margin-bottom: 18px;
          background: linear-gradient(90deg, var(--gold), #80653433);
        }

        .hy-story > p,
        .hy-story > section p {
          color: #d5d2cc;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.85;
          text-wrap: pretty;
        }

        .hy-story > p + p { margin-top: 1.15em; }
        .hy-story > p strong { background: transparent; color: #ffdfa0; }
        .hy-story > p a {
          color: var(--gold);
          text-decoration: underline;
          text-underline-offset: .22em;
          text-decoration-color: #ac8a52;
        }
        .hy-story > p a:hover { color: white; }
        .hy-story > p a:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }

        .hy-story > section {
          padding: clamp(22px, 4vw, 46px) 0;
          margin: 0;
          background: transparent;
          border-bottom: 1px solid #383126;
        }
        .hy-story > section .flex.flex-wrap {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(20px, 4vw, 52px);
          align-items: center;
        }
        .hy-story > section .flex.flex-wrap > div {
          margin: 0;
          padding: 0;
          width: 100%;
          min-width: 0;
        }
        .hy-story > section h1 {
          font-size: clamp(1.45rem, 2.45vw, 2.15rem);
          color: var(--gold);
          margin-bottom: 16px;
        }
        .hy-story > section img {
          width: 100%;
          height: clamp(260px, 33vw, 420px);
          object-fit: cover;
          border: 1px solid #55472f;
          border-radius: 16px;
          box-shadow: 0 12px 32px #0005;
        }
        @media (min-width: 901px) {
          .hy-story > section:nth-of-type(even) .flex.flex-wrap > div:last-child {
            order: -1;
          }
        }
        @media (max-width: 900px) {
          .hy-story > section .flex.flex-wrap { grid-template-columns: minmax(0, 1fr); }
          .hy-home > .hy-story { border-radius: 16px; }
        }
      `}</style>
      <AutoSlider />
      <Profilea />

      <div className=" hy-story mx-auto mt-5 mb-5 pl-2 shadow-sm hover:shadow-md transition-shadow duration-300">
        <motion.h1
          className="text-2xl container mx-auto px-1 font-bold text-gray-300 mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Call Girls Hyderabad Escorts service | No Advance Payment Free Home Delivery 24×7
        </motion.h1>
        <motion.p
          className="text-white container mx-auto px-2 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hyderabad City is a known city{" "}
          <strong className=" bg-yellow-700 text-black">
            that is popular for technical connections, cyber hubs, the
            world-famous Biryani and Indian hubs of pharmaceuticals and
            biotechnology
          </strong>
          . Apart from this, there are also many tourist attraction centers such
          as Malls, 5-star hotels, bars, cafe, nightclubs, red light areas, etc.
          Hyderabad nightlife is very popular among people from all over India.
          Hyderabad is much more exciting at night than it is during the day and
          sexy call girls Hyderabad escorts are the best option to make the
          night even more adventurous. These girls are ready to accompany the
          clients for the whole night or just for a few hours. So are you ready
          to explore the beauty of this vibrant city? Welcome to this city full
          of erotic fun and adventure.
        </motion.p>
        <motion.p
          className="text-white container mx-auto px-2 mt-3 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          You will never feel disappointed and sad after coming here and a
          different energy will flow in your body. To understand the Hyderabad
          nightlife deeply you need a hot companion and for that companion, you
          can hire our call girls at a very reasonable price or low price which
          is ₹2499. This price will give you the full value and you will come
          closer to{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-300">
            Hyderabad Escorts service
          </a>
          .
        </motion.p>
        <p className="text-white mt-3 container mx-auto px-2 leading-relaxed">
          This is the real low rate ever in Hyderabad and We also offer free
          home delivery within 20 minutes. Interestingly, we accept all kinds of
          payment methods like cash, online, card, UPI, and Cash Payment. Here
          you will find all types of service that will rejuvenate your senses
          and fill your mind with peace. We always give importance to customer
          satisfaction and that is why we are the No. 1 call girls agency in
          Hyderabad. So Call us Hyderabad Call Girls Service.
        </p>
      </div>
      <Areas />

      <ProfileZ />
      <TopProfile />
      <PremiumExperience />
      <ImageGallery />
      <BestProfile />

      <div className=" hy-story mx-auto mt-5 mb-5 pl-2 shadow-sm hover:shadow-md transition-shadow duration-300">
        <motion.h2
          className="text-3xl font-bold container mx-auto px-2 text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          List of 1000+ Sexy and Hot Call Girl WhatsApp Numbers & Phone Numbers
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Call Girl Hyderabad मे आप सभी का हार्दिक स्वागत है। हैदराबाद जैसे बड़े
          शहर मे सब अपने अधूरे सपनो को पूरा करने आते है। इन सपनो मे कामुक सपने
          भी आते है जो किसी से पुरे हो जाते है और कुछ लोगो के पुरे नहीं होते
          जिससे वे अपने अधूरे कामुक सपनो के साथ ही जीवन व्यतीत करते है। अब और
          नहीं अधूरे सपने वाले व्यक्तियों के लिए हैदराबाद एस्कॉर्ट्स 24/7 तैयार
          हैं। आज हम आपको{" "}
          <strong className=" bg-yellow-700 text-black">
            100% Real Indian Girls WhatsApp Number
          </strong>{" "}
          देने वाले है जिससे आप अपने लिए हॉट लड़कियों को आसानी से बुक कर सकते
          है। हमारी एजेंसी असली तस्वीरों के साथ कॉल गर्ल्स व्हाट्सएप नंबरों की
          एक सूची प्रदान करती है। आप इन्हे पुरे दिन मे कभी भी कॉल कर सकते है ये
          लड़कियां भी बात करने के लिए उतनी ही उत्सुक है जितने की आप। आप देर रात
          तक इनसे बात करके अपनी सभी भावनाओं का साँझा कर सभी दुखो को खुशियों मे
          बदल सकते है। हम प्रतिदिन अपनी 550+ मॉडल कॉल गर्ल्स व्हाट्सएप नंबर की
          सूची मे नई लड़कियों के नंबर जोड़ते है। जिससे ग्राहकों को भी डेली नई
          लड़की से बात करने का मौका मिलता है। वे सभी आपके साथ आपकी प्रेमिका जैसा
          व्यावार करेगी ताकि आपको कभी भी अकेलेपन का एहसास न हो.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          बस सर्च करे- हैदराबाद एस्कॉर्ट्स नियर मी, कॉल गर्ल्स नियर मी, हैदराबाद
          कॉल गर्ल नियर मी, हैदराबाद कॉल गर्ल्स नियर मी, इंडियन गर्ल व्हाट्सएप
          नंबर, व्हाट्सएप नंबर गर्ल, भाभी व्हाट्सएप नंबर, कॉल गर्ल व्हाट्सएप
          नंबर, व्हाट्सएप गर्ल रियल नंबर खोजना होगा। Call Girl WhatsApp Number,
          whatsapp नंबर गर्ल, Bhabhi Whatsapp Number, whatsapp गर्ल नंबर, इंडियन
          लड़की whatsapp नंबर और Girl Whatsapp Number List.
        </motion.p>
      </div>

      <div className=" hy-story mx-auto mt-5 mb-5 pl-2 shadow-sm hover:shadow-md transition-shadow duration-300">
        <motion.h2
          className="text-2xl font-bold container mx-auto px-2 text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Sexy Web Series Actresses and Multinational Company Girls Available at
          Hydrabad Escorts.in Call Girls in Hyderabad
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hey gentlemen, today we offer the newly added collection of adult web
          series actresses and MNCs Girls at our Hyderabad Call Girl Agency at
          an affordable price. If you want some extra thrill during your
          intimate session then these female companion is the right choice for
          you. All our web series models are ultra-sexy and well-trained in all
          erotic activities. Dakshi is a popular web series actress who joins
          our agency to fulfill the wild desires of clients. Now You can hire
          her for just ₹15000 per night with free doorstep delivery. If you want
          to go on a romantic date then our MNC's girls. They are innocent,
          cute, and virgin girls, and join us for extra money. You can be the
          first person who break their virginity. Hire them 20k per night with
          free room.
        </motion.p>
        <motion.h2
          className="text-2xl mt-5 font-bold container mx-auto px-2 text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get 50% Discount on Hot Call Girls in Hyderabad Hotels
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Here you can enjoy an amazing erotic session with the hottest call
          girls of Hyderabad. Discover your lazy female companion who will
          provide you with genuine services. You can get more than 50% discount
          on any girl in the hotel to fulfill your erotic desires. All you have
          to do is break free from all your domestic restrictions and make a
          connection with these women. Our girls are very friendly and sociable
          who will mingle with you within a few minutes. You do not have to
          worry about anything. You can book them by following just a few steps
          and they are ready to accompany you to any kind of party or hotel
          room. They are the best option for clubs, hangouts, dinner dates,
          night outs etc. So book the sexiest Hyderabad call girls without any
          delay as high class girls are waiting for you.
        </motion.p>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hyderabad Housewife Call Girl Whatsapp Number for Adult Entertainment
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Desi housewife escorts whose service someone once takes, he can never
          forget them in life and always remembers the moments spent with them.
          We have ratings and reviews of every customer who took the service of
          bhabhis and all are happy and satisfied with our call girl near me
          service. They are full of lust who never disappoint you in bed and
          never give you any chance to complain and always follow your orders
          and satisfy you physically. Our website is the only website where you
          will get complete satisfaction at low price. So book them without any
          delay and enjoy sensual talk day and night with WhatsApp number list
          2025
        </motion.p>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          No.1 Call Girls in Hyderabad Available Incall Or Outcall Service with
          Cash on Delivery
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Sex is the primary need of every human being be it a man or a woman.
          But it is not possible to fulfill all the sexual desires. So now you
          have no need to be sad and worried about your sexual life. Hyderabad
          is a very beautiful city which is full of sexy girls. Everyone wants
          to enjoy the night with hot girls in this city. If you also want a lot
          of love and sexual pleasure from the most beautiful and sexy lady who
          can not only fulfill your sexual needs but also make your trip
          memorable and enjoyable during your trip. Then hyd.miky.in call girls
          Hyderabad site is the best option for you. Our agency will provide you
          with real and genuine escort girls.
        </motion.p>
      </div>

      {/*<button
        className="px-8 py-4 bg-emerald-500 rounded-lg text-white font-bold text-xl
        transform transition-all duration-500 hover:-translate-y-2 hover:rotate-2
        hover:shadow-[0_10px_20px_-5px_rgba(16,185,129,0.3)] hover:bg-emerald-600
        active:translate-y-0 active:rotate-0"
      >
        Floating Button
        <span className="ml-2 animate-ping">✨</span>
      </button>

      <button
        className="px-8 py-4 bg-black rounded-lg text-neon-pink font-bold text-xl
        border-2 border-neon-pink shadow-neon-glow hover:shadow-neon-glow-hover
        transition-all duration-300 hover:text-white hover:bg-neon-pink/20
        relative overflow-hidden"
      >
        <span className="relative z-10">NEON SIGN</span>
        <div className="absolute inset-0 bg-neon-pink/5 blur-xl animate-pulse"></div>
      </button>

      <button
        className="px-8 py-4 bg-transparent rounded-lg text-purple-300 font-bold text-xl
        border-2 border-purple-300 relative overflow-hidden group
        transition-all duration-500 hover:text-white"
      >
        <span className="relative z-10">Liquid Fill</span>
        <div
          className="absolute inset-0 bg-purple-500 -left-full group-hover:left-0 
          transition-all duration-500 mix-blend-color-burn opacity-50"
        ></div>
      </button>

      <button
        className="relative px-8 py-4 bg-slate-800 rounded-lg text-white font-bold text-xl
        hover:text-cyan-400 transition-colors duration-300 border-2 border-transparent
        before:absolute before:inset-0 before:border-2 before:border-transparent before:rounded-lg
        hover:before:animate-border-spin before:bg-gradient-to-r before:from-cyan-500 before:to-purple-500
        before:[mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]"
      >
        <span className="relative z-10">Border Magic</span>
      </button>

      <button
        className="relative group px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 rounded-lg 
        text-white font-bold text-xl overflow-hidden transition-all duration-500 hover:scale-105
        hover:shadow-[0_0_40px_5px_rgba(99,102,241,0.3)]"
      >
        <span className="relative z-10">WhatsApp</span>
        <div
          className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 opacity-0 
          group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
        ></div>
      </button>*/}

      <BookingSteps />
      <PriceTable />

      <div className=" hy-story mx-auto mt-5 mb-5 pl-2 shadow-sm hover:shadow-md transition-shadow duration-300">
        <motion.h2
          className="text-2xl font-bold container mx-auto px-2 text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Get Cheap Call Girls in Hyderabad - Bold Call Girls Photo with
          Whatsapp Number
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          When you choose a call girl, you must know which call girls will be
          better for your sexual needs. In a top-notch Hyderabad call girl
          agency, you get a wide range of numbers of gorgeous and attractive
          call girls. All these call girls are dedicated and expert in their
          work. We also have independent call girls and there are many
          advantages of booking independent call girls. You can book these girls
          to enjoy anytime.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          These girls are available for your service 24 hours a day. You can get
          the WhatsApp numbers of these girls by visiting the website through
          which you can book them anytime. Hyderabad call girl services provide
          you classy call girls at low cost which takes you to the ultimate
          pleasure. It is their duty to fulfill all your erotic needs. We
          provide all the basic facilities to the customers so that you can book
          sexy call girls from Hyderabad call girl service for the whole night
          at any time. The time has come for which you were waiting for such an
          agency where you can book from Russian girls to local girls.
        </motion.p>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hyderabad Housewife Call Girl Whatsapp Number for Adult Entertainment
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Desi housewife escorts whose service someone once takes, he can never
          forget them in life and always remembers the moments spent with them.
          We have ratings and reviews of every customer who took the service of
          bhabhis and all are happy and satisfied with our call girl near me
          service. They are full of lust who never disappoint you in bed and
          never give you any chance to complain and always follow your orders
          and satisfy you physically. Our website is the only website where you
          will get complete satisfaction at low price. So book them without any
          delay and enjoy sensual talk day and night with WhatsApp number list
          2025
        </motion.p>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Real Indian Call Girls Whatsapp Number | Online Girls Photos with
          Phone Number 2025
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          हमारी लोगप्रिय और सबसे अधिक मांग वाली हैदराबाद कॉल गर्ल्स एजेंसी मे
          आपका स्वागत है। अगर आप भी उन लोगो मे से है जो अपनी बेरंग रातों को
          रंगीन करना चाहते है और सेक्स के गहरे आनंद मे सराबोर होना चाहते है तो
          आप बिल्कुल सही जगह पहुंचे है। आपको यहाँ हर प्रकार की लड़की मिलेगी जो
          आपको सेक्स सेवाओं से लेके ऑनलाइन कामुक बातों का आनंद देगी। ये हर तरह
          की गतिविधि मे परफेक्ट और एक्सपर्ट है जो आपको कभी भी किसी तरह की शिकायत
          का मौका नहीं देगी और न आपको बिस्तर पर निराश करेगी। हर समय बस आपको
          संतुष्ट करने के लिए तैयार रहेग ।
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          आज के डिजिटल दौर मे सेक्स करने की भावना और तेज़ हो चुकी है हर कोई
          सेक्स करना चाहता है और अपनी निजी इच्छाओं को पूरा करना चाहता है। तो बस
          बिना किसी झिझक के हमे कॉल करे या हमारी वेबसाइट पर जाके कॉल गर्ल्स को
          बुक करे।{" "}
          <strong className=" bg-yellow-500 text-black">
            हैदराबाद सेक्सी कॉल गर्ल्स, सेक्स हैदराबाद कॉल गर्ल्स व्हाट्सएप
            नंबर, हैदराबाद में कॉल गर्ल्स, कॉल गर्ल्स नियर मी, सेक्स हैदराबाद
            कॉल गर्ल्स कॉन्टैक्ट नंबर, हैदराबाद में हॉट कॉल गर्ल्स, हैदराबाद
            फ्री होम डिलीवरी 24×7, रंडियों के नंबर, कॉल गर्ल नंबर हैदराबाद, हॉट
            हैदराबाद कॉल गर्ल्स, व्हाट्सएप नंबर, हैदराबाद कॉल गर्ल, हैदराबाद कॉल
            गर्ल्स के नंबर, हैदराबाद कॉल गर्ल फोन नंबर, हैदराबाद कॉल गर्ल के
            नंबर, सबसे सस्ती हैदराबाद कॉल गर्ल्स, सेक्स हैदराबाद कॉल ग्रिल फोन
            नंबर, हैदराबाद में सेक्सी कॉल गर्ल्स
          </strong>{" "}
          हैदराबाद में कॉल गर्ल|
        </motion.p>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          VIP लड़कियों के नंबर, Hyderabad कॉल गर्ल्स लिस्ट | कॉल गर्ल WhatsApp
          नंबर
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          क्या अपने आस पास कॉल गर्ल्स की तलाश कर रहे है या नजदीकी लड़कियों का
          व्हाट्सप्प नंबर चाहते है तो अब आप भी हमारी वेबसाइट पर जाके ढूंढ सकते
          है। बस आपको इंटरनेट पर सर्च करना है हैदराबाद में कॉल गर्ल्स, हैदराबाद
          कॉल गर्ल नंबर, हैदराबाद में कॉल गर्ल, कॉल गर्ल्स संपर्क नंबर हैदराबाद,
          मेरे पास कॉल गर्ल्स, हैदराबाद में कॉल गर्ल्स सेवा, हैदराबाद कॉल गर्ल्स
          संपर्क नंबर, हैदराबाद में कॉल गर्ल्स, हैदराबाद कॉल गर्ल्स नंबर,
          हैदराबाद कॉल गर्ल, हैदराबाद कॉल गर्ल्स।
        </motion.p>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Call Now! Meet Real Call Girls in Hyderabad
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          If you are really looking for Hyderabad call girls service to fulfill
          your erotic dreams then you are at the right place. Our call girl
          agency is one of the best agencies in the whole of India. For people
          troubled by life, our website provides a comprehensive list of call
          girls who can be contacted through the web portal or through phone. So
          that you enjoy the service for which you have spent your money. These
          girls are completely honest, dedicated and guarantee complete privacy
          of the clients.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Call girls services provided by Call Girls Services Hyderabad are
          completely legal and legal. You will never have to face any risk.
          These girls are trained and professional who provide memorable
          services to their clients. By staying with these girls, you will never
          feel that you are with a call girl, she will love you more than your
          girlfriend. So without any delay book our{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-400">
            Hyderabad Call Girls Near Me.
          </a>
        </motion.p>

        <section className="relative py-20 bg-black">
          <div className="container mx-auto px-">
            <div className="flex flex-wrap items-center">
              <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
                  One Night Stand in Hyderabad
                </h1>
                <p className="text-lg text-green-100">
                  Enjoy one night stand in Hyderabad with young college girls,
                  mature housewives, foreign Russian escort girls, sexy MILF
                  Tamil aunty in low-cost budget.
                </p>
              </div>
              <div className="w-full lg:w-1/2 px-4">
                <img
                  src={assets.image1}
                  alt="About Us"
                  className="rounded-lg shadow-xl h-96 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="relative py- bg-black">
          <div className="container mx-auto px-">
            <div className="flex flex-wrap items-center">
              <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
                  Celebrity Escorts Hyderabad
                </h1>
                <p className="text-lg text-green-100">
                  Meet B-Town cock bouncing dolls in Madras only at Babes in
                  Hyderabad call girl service. From BJ to cum-swapping, indulge
                  in various flavors of sex like never before.
                </p>
              </div>
              <div className="w-full lg:w-1/2 px-4">
                <img
                  src={assets.image4}
                  alt="About Us"
                  className="rounded-lg shadow-xl h-96 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="relative py-20 bg-black">
          <div className="container mx-auto px-">
            <div className="flex flex-wrap items-center">
              <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
                  Escorts Near Hyderabad Airport
                </h1>
                <p className="text-lg text-green-100">
                  Itching to utilize your time as there’s a gap between your
                  flight timings? If yes, then book Babes in Hyderabad escorts
                  service near Hyderabad airport for one-shot experience.
                </p>
              </div>
              <div className="w-full lg:w-1/2 px-4">
                <img
                  src={assets.image5}
                  alt="About Us"
                  className="rounded-lg shadow-xl h-96 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="relative py- bg-black mb-12">
          <div className="container mx-auto px-">
            <div className="flex flex-wrap items-center">
              <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">
                  Women Seeking Men Hyderabad
                </h1>
                <p className="text-lg text-green-100">
                  There are uncountable horny women in Madras who falls in the
                  category of women seeking men in Hyderabad for
                  no-strings-attached-sex deals like a posh boner polishing
                  dolls.
                </p>
              </div>
              <div className="w-full lg:w-1/2 px-4">
                <img
                  src={assets.image6}
                  alt="About Us"
                  className="rounded-lg shadow-xl h-96 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <motion.h2
          className="text-2xl mt-5 container mx-auto px-2 font-bold text-white mb-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hyderabad Call Girl Service Is Available 24/7 On Cash On Delivery
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Are you aware that an exciting night is waiting for you in Hyderabad?
          All you need to do is to contact Hyderabad escort service. These curvy
          girls of Hyderabad give you heavenly pleasure. If you are a part of a
          boring lifestyle and follow the same old routine daily then you need
          our girls who will remove all your boredom and give you lots of love.
          All you need to do is to take our independent escorts service and we
          guarantee that these girls will make you aware of what real love is.
          We also know very well that many men like to travel at night for which
          they want female escorts. That is why we provide girls to customers
          for romantic dates, parties, or night outs apart from sex services.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Whatever you want an escort girl for, be it a bachelor party, a night
          out, a romantic date, a social gathering or anything else, you will
          find everything in Hyderabad escorts service. Our girls love to attend
          such parties. Through our hyd.miky.in escort agency, you will enjoy
          the best sex services in Hyderabad and that too at classy rates at
          affordable prices.
        </motion.p>
      </div>

      <ImageGalleryaa />

      <div className="hy-story mx-auto mt-5 mb-5 pl-2 shadow-sm hover:shadow-md transition-shadow duration-300">
        <motion.h2
          className="text-2xl font-bold container mx-auto px-2 text-white mb-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Book Russian Call Girls in Hyderabad from hyd.miky.in Escort Agency
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Are you finding some international stuff in Hyderabad? then
          hyd.miky.in Hyderabad Escort agency is the right website where you can
          find and book Foreign{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-400">
            Call Girls in Hyderabad
          </a>{" "}
          at affordable prices. Indians have always been fans of fair skin and
          they find foreign girls very attractive and that is why our Hyderabad
          escorts service is considered to be the best in providing foreign call
          girls service. So without any delay book these Hyderabad Russian Call
          Girls and see their skills of erotic activities in the closed room of
          the hotel. I believe you have never enjoyed sex like this before.
        </motion.p>

        <motion.h2
          className="text-xl font-bold container mx-auto px-2 text-white mb-4 mt-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Do You Know About the Strength of Escorts in Hyderabad?
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          As you might have come to know by now that we are the top escort
          service providing website in Hyderabad. Every girl available with us
          is a professional who provides top-class service. Apart from this, our
          girls have knowledge of every type of sex position which adds more
          excitement to your session.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The VIP models of Hyderabad are very expert in the art of satisfying
          their clients and this is the reason that keeps us on the top. You can
          enjoy incredible services from female Escort in Hyderabad like French
          kissing, oral sex, deep throat, roleplay, foreplay, GFE Experience,
          CUM in Mouth, Cum on Boobs, Nude body massage, Erotic massage, Anal
          Sex, threesome Sex, Shower sex, BDSM and much more.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          This is one of the few reasons why Hyderabad Call Girls service has
          emerged as a leading service. If you also want to add some spice to
          your boring life, then you should contact us as soon as possible. Our
          Hyderabad Call Girl service will take your pleasure to a different
          level. So just enjoy the sensual entertainment in your life and remove
          all the worries. Hyderabad model escorts will never disappoint you nor
          you will regret hiring them.
        </motion.p>
        <motion.h2
          className="text-xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Call Girls Near Me Are Waiting to Have Sex with You
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          After 16 years of age, the sexual feelings of any person start getting
          aroused because sex is a process of pleasure which makes life
          blissful. Some people enjoy it while some just keep imagining it. So
          go beyond imagination and book our real escorts and feel the deep
          pleasure of sex. You will have the same passion for sex and all your
          erotic desires will be fulfilled. You do not need to be shy in front
          of them in any way, you can share all your desires with them without
          hesitation. You can spend one of the best nights of your life with our
          girls.
        </motion.p>
        <motion.h2
          className="text-xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hot Hyderabad Call Girls Service @ 5k INR - Book Russian Call Girl in
          Hyderabad
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-400">
            call girl Hyderabad
          </a>{" "}
          is the most affordable and reliable in Hyderabad. We have been
          satisfying our clients with our services for the past decade. No one
          else in Hyderabad can provide you with affordable call girls from our
          agency. You are just a call away from having attractive ladies in your
          arms. We are the only ones who can fulfill your deepest fantasies and
          unfulfilled pleasures. You will be able to experience sensual pleasure
          without any hassle. All your midnight excitement troubles will end if
          you spend nights with these sexy girls. We provide energetic girls who
          perform for long hours in bed.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Due to these excellent features, most of the customers are happy with
          our cash payment services. Our services are available 24 hours a day,
          you can call us anytime, day or night.
        </motion.p>

        <motion.h2
          className="text-xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Special Types of VIP Call Girl Service in Hyderabad
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          When you visit our website, you will get the best escort services in
          Hyderabad. All the escort girls offered by our agency are very unique
          and special. All these girls are high class models which are within
          your budget. You do not need to spend a huge amount of money to book
          them. Hyderabad escort service is worth your every penny. The demand
          for our girls is increasing day by day as they do not let their
          clients go without satisfying them. Our agency is the place where all
          the sexual desires of men are fulfilled.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Many men come to us who want escorts near me for intimate adult
          entertainment. Some people choose these escorts as their companion for
          long drives. So just tell us your requirement and we will meet your
          expectations
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <strong className="text-yellow-400">Escorts for Dating:</strong>{" "}
          Whether you are planning a movie date or a romantic dinner date or a
          long drive date, Hyderabad escort service has everything for you. We
          offer beautiful young girls for dates who have amazing talent,
          experience and skills. They will make you feel superior to your
          girlfriends.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <strong className=" text-yellow-400">
            Escorts for Social Events:
          </strong>{" "}
          Are you also bored of going alone to social events, then take the help
          of one of our Call Girls who will hold your hand in all social events
          and business meetings. These girls are sociable and experienced in
          maintaining friendly relations.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <strong className=" text-yellow-400">Adult Fun Call Girls: </strong>{" "}
          Our girls offer romantic services as well as intimate services. The
          aim of our ladies is to give the highest level of satisfaction to the
          customers. You can get all the services like oral sex, anal sex,
          threesome, hard-core sex.
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <strong className=" text-yellow-400">Role-play:</strong> Role-play is
          also an important part of orgasm which not every girl does. Our girls
          are also experts in role-play who arouse your lust by putting you in
          any character as per your choice.
        </motion.p>

        <motion.h2
          className="text-xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hire Young College Hyderabad Call Girls from 4uescort.
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Hire the seductive young college girls who are working with us as
          Hyderabad Call Girls. We have different types of young call girls,
          such as young girls, college girls, office girls who are associated
          with our agency. You can book the Hotel Room at an affordable prices
          with 30-minute doorstep delivery. These naughty females are
          well-trained in satisfying their clients. You can book these young
          hotties only in 5 Star, 3 Star hotels because of safety concerns.
        </motion.p>
        <motion.h2
          className="text-2xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Best Erotic Experience with Hyderabad Call Girls WhatsApp Number
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Our Hyderabad call girls service is best in providing sexual
          satisfaction. Customers can book oral sex, massage, romantic date or
          any other sex service from them and enjoy complete freedom during the
          session. Our qualified call girls will give you a warm welcome at your
          place and hotel and will give you physical and mental satisfaction by
          providing all erotic services. Book the best hotel room for your stay
          in Hyderabad and enjoy the amazing services of our girls. We offer
          great discounts on all our girls so that every customer can experience
          heavenly pleasure within their budget. You can fulfill all your
          sensual desires while spending time with these girls.
        </motion.p>
        <motion.h2
          className="text-2xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Want to Sex with Call Girl Near Me Category | Genuine Call Girls List
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          आपको मालूम है की कॉल गर्ल्स नियर मी मे कई तरह की लड़कियां उपलब्ध है
          जैसे देसी भाभी , कॉलेज की लड़कियां , रुसी लड़कियां , मॉडल्स अदि. आप या
          तो इनसे डायरेक्ट मिल सकते है या बुक कर सकते है। आपको बस सर्च करना है
          कॉल गर्ल हैदराबाद, कॉल गर्ल संपर्क नंबर हैदराबाद, सेक्सी हैदराबाद कॉल
          गर्ल मोबाइल नंबर, हैदराबाद कॉल गर्ल्स नियर मी, हैदराबाद में कॉल गर्ल,
          हैदराबाद कॉल गर्ल संपर्क नंबर, हैदराबाद में कॉल गर्ल सेवा, कॉल गर्ल
          नियर मी, हैदराबाद में सेक्सी कॉल गर्ल्स नियर मी। तो अपनी सभी चिंताओं
          और समस्यों को भूलकर call girl ka phone number डायल करे और इन सेक्सी
          लड़कियों को बुक करे। इसे कोई फर्क नहीं पढ़ता की आपके पास डेटिंग का
          अनुभव है की नहीं ये लड़कियां हमेशा आपके साथ जाने के लिए तैयार है।
          Hyderabad Call Girl service के अलावा कोई और सर्विस आपको ऐसा सुखद अनुभव
          नहीं दे सकती है
        </motion.p>
        <motion.h2
          className="text-2xl font-bold container mx-auto px-2 text-white mb-4 mt-4"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          100% Real Hyderabad Call Girl Whatsapp List
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          In today's digital era, every man wants to have sexy chat and nude
          video call with sexy women. So if you are also one of those men who
          want to chat with hot girls on WhatsApp, then today we are providing
          you the WhatsApp number of our Hyderabad call girls, using which you
          can do sex chat. We have provided all the call girls WhatsApp number
          on a page of our website, which you can easily see. In this list, you
          can see the WhatsApp number of every woman working in{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-400">
            Hyderabad call girl
          </a>{" "}
          service.
        </motion.p>
        <motion.h2
          className="text-xl font-bold container mx-auto px-2 text-white mb-4 mt-4 "
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          100% Real Hyderabad Call Girl Whatsapp List
        </motion.h2>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          हमारी एजेंसी के पास अनगिनत सुन्दर लड़कियों के नंबर और व्हाट्सप्प ग्रुप
          है जहाँ से आप किसी भी लड़की के नंबर को चुन कर व्हाट्सप्प पर बात कर
          सकते है। ये लिस्ट आपके लिए फ्री है आप जिससे छाए उससे दोस्ती या बात कर
          सकते है। इंडियन गर्ल व्हाट्सप्प नंबर फॉर फ्रेंडशिप लिस्ट की सभी
          लड़कियां आपके साथ डेट और निजी कमरे मे जाने को तैयार है। ये लड़कियां
          आपसे हर तरह की बात करेगी रोमांटिक से लेके कामुक तक। आप दिन हो या रात
          कभी भी इन्हे कॉल कर सकते है।
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          हम इस बात से अच्छी तरह से परिचित है की जब आपके पास कोई साथी न हो और जब
          आपका दोस्त अपनी गर्लफ्रेंड से दिन रात बात करते है तो कैसा महसूस होता
          है। आप बस सुन सकते है या फिर अपनी क़िस्मत को कोस सकते है इससे बेहतर है
          की आप हमारी वेबसाइट पर आईए जहाँ आपको खूबसूरत लड़कियों को का ख़जाना
          मिलेगा | इसके साथ साथ आप{" "}
          <strong className=" bg-yellow-600 text-black">
            call girl ka phone number
          </strong>{" "}
          भी मिलेगा जंहा 1000+ लड़कियां आपके फ़ोन का इंतज़ार कर रही है जो आपको
          अपना बना लेंगी
        </motion.p>
        <motion.p
          className="text-white mt-3 container mx-auto px-2 leading-relaxed"
          initial={{ opacity: 0.2, y: 100 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          अगर आप अपने आस पास भी किसी महिला को पसंद करते है और उनके नंबर को तलाश
          करने के लिए हरेक संभव प्रयास कर चुके है पर आपको सफलता हासिल नहीं हुई
          तो हमारी वेबसाइट का रुक करे। हमारी सूची मे अपने एरिया का नाम ढूंढे और
          वह मौजूद सभी लड़कियों का आपको व्हाट्सप्प नंबर मिला जायेगा उसके साथ साथ
          आपको इंस्टाग्राम, फेसबुक, ट्विटर जैसे प्लेटफॉर्म पर अकाउंट या आईडी भी
          मिलेगी। जिनसे आप दिन या रात बात कर सकते है और Call Girls Ke Numbers पा
          सकते है |
        </motion.p>
      </div>

      <Map />
      <Tags />
      <OurPolicy />
      <FAQ />
      <MotionEffectsSection />
      <GoToTop />
      <Button />
    </div>
  );
};

export default Home;
