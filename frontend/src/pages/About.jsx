import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { FaStar, FaShieldAlt, FaHeart } from "react-icons/fa";

const AboutUs = () => {
  const features = [
    {
      icon: <FaStar className="w-8 h-8 mb-4 text-purple-500" />,
      title: "Premium Selection",
      description: "Curated collection of high-class companions",
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 mb-4 text-purple-500" />,
      title: "Verified Profiles",
      description: "100% genuine & discreet service guaranteed",
    },
    {
      icon: <FaHeart className="w-8 h-8 mb-4 text-purple-500" />,
      title: "Luxurious Experience",
      description: "Unforgettable moments with elite companions",
    },
  ];

  return (
    <div className="min-h-screen bg-black hy-about">
      <style>{`
        .hy-about {
          --gold: #edcb87;
          --edge: #493c29;
          --paper: #fff6e4;
          background: #090909;
          color: #d9d6d1;
          overflow-x: clip;
        }
        .hy-about > section {
          padding-block: clamp(40px, 6vw, 88px);
          background: transparent;
        }
        .hy-about .container {
          width: 100%;
          max-width: 1200px;
          margin-inline: auto;
          padding-inline: clamp(18px, 4vw, 52px);
        }
        .hy-about > section:first-of-type {
          background: radial-gradient(ellipse at 80% 40%, #382814, transparent 55%), #0e0d0c;
          border-bottom: 1px solid var(--edge);
        }
        .hy-about .flex-wrap {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(30px, 5vw, 72px);
          align-items: center;
        }
        .hy-about .flex-wrap > div {
          width: auto;
          min-width: 0;
          padding: 0;
          margin: 0;
        }
        .hy-about h1, .hy-about h2, .hy-about h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 500;
          color: var(--paper);
          text-wrap: balance;
          overflow-wrap: anywhere;
          background: none;
        }
        .hy-about h1 {
          font-size: clamp(38px, 5vw, 70px);
          line-height: 1.09;
          letter-spacing: -.035em;
          margin: 0 0 24px;
        }
        .hy-about h1::before, .hy-about h2::before {
          content: "";
          display: block;
          width: 68px;
          height: 2px;
          margin-bottom: 20px;
          background: linear-gradient(90deg, var(--gold), #765937);
        }
        .hy-about img {
          display: block;
          width: 100%;
          height: clamp(300px, 33vw, 440px);
          object-fit: cover;
          border: 1px solid #9b7a47;
          padding: 5px;
          border-radius: 24px 24px 70px 24px;
          background: #15130f;
          box-shadow: 0 24px 52px #0008;
        }
        .hy-about p, .hy-about ul {
          color: #d5d1ca;
          background: none;
          line-height: 1.85;
          font-size: clamp(16px, 1.25vw, 18px);
          overflow-wrap: anywhere;
        }
        .hy-about .container > .pl-2 {
          max-width: 850px;
          margin: 0 auto clamp(32px, 5vw, 64px);
          padding: 0;
          box-shadow: none;
        }
        .hy-about h2 {
          color: var(--gold);
          font-size: clamp(26px, 3vw, 38px);
          line-height: 1.25;
          margin: 1.4em 0 .6em;
        }
        .hy-about h2:first-child { margin-top: 0; }
        .hy-about p + p { margin-top: 1.15em; }
        .hy-about a {
          background: none;
          color: #f7d795;
          text-decoration: underline;
          text-underline-offset: .24em;
        }
        .hy-about a:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }
        .hy-about ul { padding: 0; list-style: none; }
        .hy-about li { padding: 10px 0; border-bottom: 1px solid #332d22; }
        .hy-about .grid { display: grid; gap: 18px; text-align: center; }
        .hy-about section:nth-of-type(2) .grid { grid-template-columns: repeat(3,minmax(0,1fr)); }
        .hy-about section:nth-of-type(2) .grid > div {
          border-radius: 20px;
          padding: clamp(23px, 3vw, 36px) 18px;
          border: 1px solid var(--edge);
          background: linear-gradient(145deg,#211e19,#121212 75%);
          transition: border-color .25s, box-shadow .25s;
        }
        .hy-about section:nth-of-type(2) .grid > div:hover {
          border-color: #a68750;
          box-shadow: 0 12px 32px #0006;
        }
        .hy-about .grid svg {
          color: var(--gold);
          width: 62px;
          height: 62px;
          padding: 16px;
          border-radius: 50%;
          border: 1px solid #695131;
          background: #332918;
          margin: 0 auto 18px;
        }
        .hy-about h3 { font-size: 24px; line-height: 1.3; }
        .hy-about .grid p { font-size: 15px; line-height: 1.65; }
        .hy-about section:last-of-type {
          background: linear-gradient(115deg,#13110e,#241d12,#13110e);
          border-block: 1px solid var(--edge);
          margin: 0;
          padding-block: 36px;
        }
        .hy-about section:last-of-type .grid { grid-template-columns: repeat(4,minmax(0,1fr)); }
        .hy-about .grid .text-4xl { font: 500 clamp(32px,4vw,50px)/1.2 Georgia,serif; color:var(--gold); }
        .hy-about .grid .text-green-100 { color: #e3dbcd; font-size: 14px; }
        @media (max-width: 800px) {
          .hy-about .flex-wrap, .hy-about section:nth-of-type(2) .grid { grid-template-columns: 1fr; }
          .hy-about section:last-of-type .grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; }
          .hy-about .grid .p-4 { padding: 12px 4px; }
          .hy-about img { height: auto; border-radius: 16px 16px 40px 16px; }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 px-4 mb-12 lg:mb-0">
              <motion.h1
                className="text-4xl lg:text-6xl font-bold text-white mb-6"
                initial={{ opacity: 0.2, y: 100 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Find Nearby Russian Call Girls in Hyderabad
              </motion.h1>
              <motion.p
                className="text-lg text-green-100"
                initial={{ opacity: 0.2, y: 100 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Hyderabad Escorts Bazaar is the finest brand which offers world
                class Russian Call Girls in Hyderabad for sex. If you are
                looking for a russian call girl sex then your search is over
                here.
              </motion.p>
            </div>
            <motion.div
              className="w-full lg:w-1/2 px-4"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://media.istockphoto.com/id/1215274990/photo/high-wide-angle-view-of-charminar-in-the-night.jpg?s=612x612&w=0&k=20&c=byyIjqgbslf-L191n6SJu0s35fvNoVeWsxV5rIPK7Sk="
                alt="About Us"
                className="rounded-lg shadow-xl h-96 w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="mx-auto mt-5 mb-5 pl-2 shadow-sm hover:shadow-md transition-shadow duration-300">
            <motion.h2
              className="text-3xl font-bold text-gray-300 mb-4 bg-gradient-to-r from-orange-600 to-white bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              High Rated Hyderabad Escorts Girl Service on your Fingertips
            </motion.h2>
            <motion.p
              className="text-gray-300 mb-3 leading-relaxed bg-gradient-to-r from-red-600 to-purple-500 bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              The highly talented and modern call girls and Hyderabad Escorts
              continue to win customers’ hearts through exceptional services.
              The hardworking girl brings a sense of completeness and
              satisfaction to every customer encounter. That is why our agency
              is synonymous with providing a perfect girlfriend and dream
              partner to customers in different situations. Book an attractive
              girlfriend online from this agency to experience the most
              satisfactory Call girls services with our escorts. The best thing
              is that everything will be designed and offered as per your
              fantasies. An exciting moment to cherish throughout your life can
              unfold in a meeting with our Hyderabad escorts.ome to this city
              full of erotic fun and adventure.
            </motion.p>
            <motion.h2
              className="text-3xl font-bold text-gray-300 mb-4 bg-gradient-to-r from-orange-600 to-white bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Book Hyderabad Escorts Service at Whatsapp Number
            </motion.h2>
            <motion.p
              className="text-gray-300 mb-3 leading-relaxed bg-gradient-to-r from-red-600 to-purple-500 bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Providing seamless services at your doorstep is our agency’s main
              Hyderabad. The tempting physique of call girls in Hyderabad, never
              let down their partners easily. That type of seamless experience
              is always focused on providing the best services to every visitor.
              We always help our clients to find the perfect partners for the
              night. Customers can explore the gallery section for choosing
              escorts according to their needs. If you want to spend some
              quality time with these hot Escorts in Hyderabad. Then this agency
              exists for clients like you. We never let down our customers in
              form of service eroticism. All Hyderabad Call Girls which is
              working for us are well-trained and professional in providing
              sensual services. They never let down their partners easily until
              you will not reach a new level of satisfaction. So, what will stop
              you to get these call girls on your bed for ideal sessions and
              romantic moments?
            </motion.p>
            <motion.p
              className="text-gray-300 mb-3 leading-relaxed bg-gradient-to-r from-red-600 to-purple-500 bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Joyful love adventures that you can enjoy with a high-class woman,
              are really excellent. Hyderabad call girls with attractive figures
              are popular for elite services. They work according to their
              desires and serve others with great enthusiasm. Playing with an
              attractive body can be an exciting thing for you to add some
              joyous memories in your love life. The seductive independent
              Hyderabad escorts are ready to serve you by giving their best
              efforts. Think about hiring the right partner for one night.
              Pleasant moments that you can get with stunning ladies are
              appreciatable. Just think of playing with a shapely figure and
              feel like it was before.
            </motion.p>

            <motion.h2
              className="text-3xl font-bold text-gray-300 mb-4 bg-gradient-to-r from-orange-600 to-white bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Most Trusted Hyderabad Escorts Agency
            </motion.h2>
            <motion.p
              className="text-gray-300 mb-3 leading-relaxed bg-gradient-to-r from-red-600 to-purple-500 bg-clip-text text-transparent"
              initial={{ opacity: 0.2, y: 100 }}
              transition={{ duration: 1 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Hyderabad Escorts Bazaar is the most trusted and reliable escort
              service provider since 2015. We have most beautiful and
              sophisticated escorts who are ready to go at your decided place or
              any other location. These call girls in Hyderabad Escorts Agency
              are experts to behave very gently in crowded places. You will be
              glad to know that they are very well aware of many common
              languages. This will help them to understand the needs of
              customers.We can say that the main focus of these female escorts
              is providing the best services to their client to quench their
              lust for sex. Our Hyderabad calls girls know the art of seducing
              their partners in bed and tease them to get out the romance inside
              from them. Believe us, you will never get this type of experience
              from your girlfriend or spouse.{" "}
              <a href="https://www.4uescort.in/" className=" bg-yellow-500 text-black">
                Hyderabad Call Girls
              </a>{" "}
              will break all the walls and be shameless while having amazing
              sessions in bed. The intercourse customers are getting is out of
              this world. There are some benefits of booking these hot girls and
              escorts:
            </motion.p>

            <div className=" mb-8 mt-8">
              <ul className="space-y-2 text-gray-400 bg-gradient-to-r from-orange-600 to-white bg-clip-text text-transparent">
                <motion.li
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  1. Cheap Rates
                </motion.li>
                <motion.li
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  2. Satisfaction Guarantee
                </motion.li>
                <motion.li
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  3. Incall & outcall service
                </motion.li>
                <motion.li
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  4. Real women as a photos
                </motion.li>
                <motion.li
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  5. 24*7 availability
                </motion.li>
              </ul>
            </div>
          </div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4 mt-4"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-xl hover:bg-white/20 transition-all duration-300"
                initial={{ opacity: 0.2, y: 100 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <motion.div
                  className="flex flex-col items-center"
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  {feature.icon}
                  <motion.h3
                    className="text-xl font-semibold text-white mb-2"
                    initial={{ opacity: 0.2, y: 100 }}
                    transition={{ duration: 1 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {feature.title}
                  </motion.h3>
                  <motion.p
                    className="text-gray-200"
                    initial={{ opacity: 0.2, y: 100 }}
                    transition={{ duration: 1 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    {feature.description}
                  </motion.p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-900 text-white mb-8">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid md:grid-cols-4 gap-8 text-center"
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {[
              { number: "Book", label: "Right Now" },
              { number: "50+", label: "Girls Available in One Cities" },
              { number: "10000+", label: "Happy Clients" },
              { number: "50+", label: "Cities Available" },
            ].map((stat, index) => (
              <div key={index} className="p-4">
                <motion.div
                  className="text-4xl font-bold mb-2"
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>
                <motion.div
                  className="text-green-100"
                  initial={{ opacity: 0.2, y: 100 }}
                  transition={{ duration: 1 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  {stat.label}
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
