import React, { useContext, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedProfile from "../component/RelatedProfile";
import FAQ from "../component/FAQ";
import Areas from "../component/Areas";

function getProfile(profiles, id) {
  if (!Array.isArray(profiles) || id == null) return null;
  return profiles.find((item) => {
    const value = item?._Id ?? item?._id ?? item?.id;
    return value != null && String(value) === String(id);
  });
}

function photosOf(value) {
  const list = Array.isArray(value) ? value : [value];
  return [
    ...new Set(list.filter((url) => typeof url === "string" && url.trim())),
  ];
}

function Gallery({ profile }) {
  const [selected, select] = useState(null);
  const [failed, setFailed] = useState([]);
  const touch = React.useRef(null);
  const strip = React.useRef(null);
  const photos = photosOf(profile.image).filter((src) => !failed.includes(src));
  const index = Math.max(0, photos.indexOf(selected));
  const current = photos[index];

  React.useEffect(() => {
    const row = strip.current;
    const button = row?.children[index];
    if (button)
      row.scrollLeft =
        button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
  }, [index, current]);

  function move(step) {
    if (photos.length > 1)
      select(photos[(index + step + photos.length) % photos.length]);
  }

  if (!current)
    return <div className="pd-photo pd-missing">Image unavailable</div>;

  return (
    <div
      className="pd-gallery"
      role="group"
      aria-label="Profile photos"
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const step = e.key === "ArrowLeft" ? -1 : 1;
        move(step);
        strip.current?.children[
          (index + step + photos.length) % photos.length
        ]?.focus({ preventScroll: true });
      }}
    >
      <div
        className="pd-photo"
        onTouchStart={(e) => {
          touch.current = e.touches.length === 1 ? e.touches[0] : null;
        }}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onTouchEnd={(e) => {
          const start = touch.current;
          touch.current = null;
          if (!start || e.touches.length) return;
          const end = e.changedTouches[0];
          const dx = end.clientX - start.clientX;
          if (
            Math.abs(dx) > 45 &&
            Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.5
          ) {
            move(dx < 0 ? 1 : -1);
          }
        }}
      >
        <img
          key={current}
          src={current}
          alt={profile.name || "Profile"}
          onError={() => setFailed((old) => [...old, current])}
        />
        {photos.length > 1 && (
          <span aria-live="polite">
            {index + 1} / {photos.length}
          </span>
        )}
      </div>
      {photos.length > 1 && (
        <div className="pd-strip" ref={strip}>
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => select(src)}
            >
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Profile() {
  const { profileId } = useParams();
  const { profiles, loading } = useContext(AppContext);
  const profileData = getProfile(profiles, profileId);

  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [profileId]);

  if (!profileData) {
    return (
      <div className="min-h-screen bg-black px-5 py-24 text-center text-stone-200">
        {loading || profiles == null ? (
          <p role="status">Loading profile…</p>
        ) : (
          <>
            <h1 className="mb-5 font-serif text-3xl">Profile not found</h1>
            <Link to="/all-profile" className="text-amber-200 underline">
              All Profiles
            </Link>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="pd-page mx-auto max-w-7xl px-4 py-7 text-stone-200 sm:px-6 lg:px-10 lg:py-12">
      <style>{`
        .pd-page { background: radial-gradient(ellipse 90% 650px at 50% 0,#201c13,transparent),#080808; overflow-wrap:anywhere; }
        .pd-layout { display:grid; gap:clamp(18px,3vw,42px); align-items:start; }
        .pd-gallery { min-width:0; }
        .pd-photo { position:relative; aspect-ratio:4/5; width:100%; overflow:hidden; background:#161511; border:1px solid #63502e; border-radius:22px; touch-action:pan-y pinch-zoom; }
        .pd-photo img,.pd-strip img { width:100%; height:100%; object-fit:cover; object-position:center top; display:block; }
        .pd-photo span { position:absolute; bottom:16px; right:16px; background:#090909d9; color:#f8dfaa; border:1px solid #ffffff38; border-radius:20px; padding:6px 14px; font-size:13px; font-variant-numeric:tabular-nums; }
        .pd-missing { display:grid; place-items:center; }
        .pd-strip { position:relative; display:flex; gap:10px; overflow-x:auto; padding:12px 2px 6px; scrollbar-width:thin; scrollbar-color:#89713f transparent; }
        .pd-strip button { flex:none; width:clamp(58px,8vw,78px); aspect-ratio:4/5; padding:3px; border:1px solid #443e32; border-radius:13px; cursor:pointer; }
        .pd-strip img { border-radius:9px; }
        .pd-strip button[aria-pressed=true] { border-color:#ffd77e; background:#46391e; }
        .pd-page :is(a,button):focus-visible { outline:2px solid #ffda8b; outline-offset:2px; }
        .pd-details { min-width:0; padding:clamp(18px,3vw,38px); border-radius:22px; border:1px solid #453924; background:linear-gradient(140deg,#211e17,#101010 45%); }
        .pd-details h1 { display:flex; gap:12px; align-items:center; font:500 clamp(32px,4.2vw,56px)/1.14 Georgia,serif; letter-spacing:-.03em; color:#f6dda7; margin:0 0 14px; }
        .pd-details h1 img { width:24px; height:24px; flex:none; }
        .pd-actions { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; margin:24px 0; }
        .pd-actions a { padding:12px 4px; font-size:14px; }
        .pd-actions svg { width:19px; height:19px; flex:none; }
        .pd-bio { color:#e2dfd7; font-size:16px; line-height:1.85; }
        .pd-page > section.my-6 { border-color:#433823; background:linear-gradient(125deg,#1e1b14,#0e0e0e); }
        .pd-page > section.my-6 h2 { margin-top:0; }
        @media(min-width:960px) {
          .pd-layout { grid-template-columns:minmax(0, 0.94fr) minmax(0,1.06fr); }
          .pd-gallery { position:sticky; top:var(--navbar-height,130px); }
          .pd-photo { max-height:max(360px,calc(100dvh - 270px)); }
        }
        @media(max-width:370px) {
          .pd-actions { grid-template-columns:1fr; }
        }
      `}</style>
      <div className="pd-layout">
        <Gallery key={profileId} profile={profileData} />
        <div className="pd-details">
          <h1 data-seo-title>
            {profileData.name}
            <img src={assets.verified_icon} alt="" />
          </h1>
          <div className="container mx-auto px-2 flex items-center gap-1 mt-2">
            <img src={assets.star_icon} className="h-4 w-4" alt="" />
            <img src={assets.star_icon} className="h-4 w-4" alt="" />
            <img src={assets.star_icon} className="h-4 w-4" alt="" />
            <img src={assets.star_icon} className="h-4 w-4" alt="" />
            <img src={assets.star_icon} className="h-4 w-4" alt="" />
          </div>

          <div className="pd-actions">
            <a
              href="tel:+919155740236"
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-amber-200 bg-amber-200 text-stone-950 hover:bg-amber-100"
            >
              <svg
                className="w-6 h-6"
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
              href="https://walink.me/87l1ee"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-amber-200 bg-emerald-800 text-white hover:bg-emerald-700"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
              </svg>
              WhatsApp
            </a>
          </div>

          <p data-seo-description className="pd-bio">
            {profileData.description}
          </p>

          <hr className="mt-6 border-amber-100/15" />

          <div className="mt-4 divide-y divide-white/10 text-sm leading-6 text-stone-300">
            <p className="py-3 first:font-semibold first:text-amber-200">
              100% Genuine Profile
            </p>
            <p className="py-3 first:font-semibold first:text-amber-200">
              Cash payment is available when you book your hotels and send the
              hotels details to our call girls agency.
            </p>
            <p className="py-3 first:font-semibold first:text-amber-200">
              {/*<img src={assets.verified_icon} className="py-3 first:font-semibold first:text-amber-200" alt="" /> */}
              We provide 24/7 Client's Support until they meet the right girls.
            </p>
            <p className="py-3 first:font-semibold first:text-amber-200">
              They understand what men want and how to provide it.
            </p>
            <p className="py-3 first:font-semibold first:text-amber-200">
              They have mastered the art of seduction and sensual satisfaction.
            </p>
            <p className="py-3 first:font-semibold first:text-amber-200">
              They yearn to entertain men and satisfy them sensually.
            </p>
            <p className="py-3 first:font-semibold first:text-amber-200">
              They know how to dress and conduct themselves on various
              occasions.
            </p>
          </div>
        </div>
      </div>

      {/** --------------Description Section---------- */}
      <div className="mx-auto my-12 max-w-4xl rounded-3xl border border-amber-200/15 bg-stone-950 p-5 sm:p-10">
        <div className=" flex">
          <h2 className="mb-5 font-serif text-2xl font-medium leading-snug text-amber-100 sm:text-3xl">
            Hyderabad Call Girl Services Available in 24✕7, With Cash Payment.
          </h2>
        </div>

        <div className="flex flex-col gap-5 leading-8 text-stone-300">
          <p className="container mx-auto px-2">
            Hyderabad is a beautiful yet busy area. It's famous for its diverse
            culture and heritage, including breathtaking monuments like
            Chowmahalla Palace, Charminar, and The FalakNuma Palace. But your
            stay in this place can be boring despite its beauty and attractions
            if you spend time alone.
          </p>
          <p className="container mx-auto px-2">
            Our{" "}
            <a href="https://www.4uescort.in/" className=" text-yellow-400">
              Independent Escorts in Hyderabad
            </a>{" "}
            are eager to help you enjoy your stay in style. They can help you
            explore the heritage and culture of this city. You can enjoy the
            exotic nightlife and beautiful pubs in the company of our models.
            Our seductresses are the highlight of this city because they know
            how to make men enjoy every moment they spend here. Their enthusiasm
            and energy make every man yearn to hang out with them.
          </p>
          <p className="container mx-auto px-2">
            With our vast selection of beautiful models, you can quickly find
            the woman to book for a date, special occasion, or relaxing. We
            understand your nature as a visual creature. Therefore, we have
            taken the time to find the most gorgeous women to provide our
            Hyderabad escort services. These babes have different physical
            features and personality traits. Whether you want to spend time with
            one or several models, you will always find your dream girls in our
            selection.
          </p>
          <p className="container mx-auto px-2">
            We have short, tall, slim, booty, and busty models eager to meet
            you. Our website has beautiful images of the escorts you can hire to
            entertain you. Please browse through our gallery to check their
            profiles and book the ones that appeal to you the most.
          </p>
        </div>
      </div>

      {/** ---------Display Related Profiles--------- */}
      <div className="container mx-auto px-2">
        <RelatedProfile category={profileData.category} />
      </div>
      <div className="mx-auto max-w-4xl py-10 sm:py-14">
        <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
          EMOTIONAL SUPPORT AND FRIENDSHIP- SAFE AND SECURE SERVICE AVAILABLE
        </h2>
        <p className="mb-5 text-base leading-8 text-stone-300">
          Most men like professionals escorts for emotional support. Our models
          create an engaging and warm atmosphere. Even if you're going through a
          divorce or need a beautiful woman to encourage you after a breakup,
          our temptresses will provide all the support you desire. Moreover,
          they can be your companions when traveling or relaxing in town. Their
          meaningful, intellectual conversations will make you forget all your
          worries and indulge in your enjoyment and exploration of the city.
          With these models, you'll never endure boredom or loneliness.
        </p>
        <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
          Book Our Sexiest Escorts in Hyderabad Now!
        </h2>
        <p className="mb-5 text-base leading-8 text-stone-300">
          Are you lonely, bored, or tired? Do you need a beautiful woman to help
          you relax or explore the city? Maybe you're traveling to Hyderabad and
          need somebody to keep you company or entertain you. We have the
          sexiest low price escorts eager to spend quality time with you. These
          babes understand your desires and are ready to exceed your
          expectations when providing sensual pleasure.
        </p>
        <p className="mb-5 text-base leading-8 text-stone-300">
          Whether you are a local or a visitor, you have no reason to be lonely
          or bored in Hyderabad. Our sexy babes can entertain you, keep you
          company, help you relax, or tour the city. Moreover, they are flexible
          and ready to fit into your schedule. Please call us to hire the{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-400">
            best escorts in Hyderabad
          </a>
          . We guarantee you unimaginable sensual pleasure and ultimate
          satisfaction!
        </p>
      </div>

      <section className="my-6 overflow-hidden rounded-3xl border border-white/10 bg-stone-950">
        <div className="mx-auto">
          <div className="flex flex-wrap items-center ">
            <div className="w-full lg:w-1/2 p-6 sm:p-10">
              <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
                One Night Stand in Hyderabad
              </h2>
              <p className="leading-8 text-stone-300">
                Enjoy one night stand in Hyderabad with young college girls,
                mature housewives, foreign Russian escort girls, sexy MILF Tamil
                aunty in low-cost budget.
              </p>
            </div>
            <div className="relative h-80 w-full overflow-hidden sm:h-96 lg:h-auto lg:min-h-[24rem] lg:w-1/2 lg:self-stretch">
              <img
                src={assets.image1}
                loading="lazy"
                decoding="async"
                alt="About Us"
                className="absolute inset-0 block h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="my-6 overflow-hidden rounded-3xl border border-white/10 bg-stone-950">
        <div className="mx-auto">
          <div className="flex flex-wrap items-center lg:flex-row-reverse">
            <div className="w-full lg:w-1/2 p-6 sm:p-10">
              <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
                Celebrity Escorts Hyderabad
              </h2>
              <p className="leading-8 text-stone-300">
                Meet B-Town cock bouncing dolls in Madras only at Babes in
                Hyderabad call girl service. From BJ to cum-swapping, indulge in
                various flavors of sex like never before.
              </p>
            </div>
            <div className="relative h-80 w-full overflow-hidden sm:h-96 lg:h-auto lg:min-h-[24rem] lg:w-1/2 lg:self-stretch">
              <img
                src={assets.image4}
                loading="lazy"
                decoding="async"
                alt="About Us"
                className="absolute inset-0 block h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="my-6 overflow-hidden rounded-3xl border border-white/10 bg-stone-950">
        <div className="mx-auto">
          <div className="flex flex-wrap items-center ">
            <div className="w-full lg:w-1/2 p-6 sm:p-10">
              <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
                Escorts Near Hyderabad Airport
              </h2>
              <p className="leading-8 text-stone-300">
                Itching to utilize your time as there’s a gap between your
                flight timings? If yes, then book Babes in Hyderabad escorts
                service near Hyderabad airport for one-shot experience.
              </p>
            </div>
            <div className="relative h-80 w-full overflow-hidden sm:h-96 lg:h-auto lg:min-h-[24rem] lg:w-1/2 lg:self-stretch">
              <img
                src={assets.image5}
                loading="lazy"
                decoding="async"
                alt="About Us"
                className="absolute inset-0 block h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="my-6 overflow-hidden rounded-3xl border border-white/10 bg-stone-950">
        <div className="mx-auto">
          <div className="flex flex-wrap items-center lg:flex-row-reverse">
            <div className="w-full lg:w-1/2 p-6 sm:p-10">
              <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
                Women Seeking Men Hyderabad
              </h2>
              <p className="leading-8 text-stone-300">
                There are uncountable horny women in Madras who falls in the
                category of women seeking men in Hyderabad for
                no-strings-attached-sex deals like a posh boner polishing dolls.
              </p>
            </div>
            <div className="relative h-80 w-full overflow-hidden sm:h-96 lg:h-auto lg:min-h-[24rem] lg:w-1/2 lg:self-stretch">
              <img
                src={assets.image6}
                loading="lazy"
                decoding="async"
                alt="About Us"
                className="absolute inset-0 block h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl py-10 sm:py-14">
        <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
          Reasons Why Our Female Escorts in Hyderabad Are Unmatched
        </h2>
        <p className="mb-5 text-base leading-8 text-stone-300">
          The ladies that we present to you as female escorts in Hyderabad are
          special because of their gorgeous looks and elegance. Every escort is
          handpicked to make sure that she is not only beautiful but also smart
          and classy as well. This combination makes it possible for clients to
          have a memorable time with us.
        </p>
        <p className="mb-5 text-base leading-8 text-stone-300">
          In addition, our escorts service are very friendly and can easily
          engage in intelligent conversations and they are appropriate for any
          event. Whether it is business dinner or you might be in town and keen
          to have best time ever than anything, our escorts will do just that.
        </p>
        <p className="mb-5 text-base leading-8 text-stone-300">
          Also, the{" "}
          <a href="https://www.4uescort.in/" className=" text-yellow-400">
            Hyderabad escorts services
          </a>{" "}
          are professional and discreet with our female escorts. We value your
          privacy and satisfaction that is why each meeting with our escorts is
          not only pleasant, but also safe and discreet.
        </p>

        <h2 className="mb-5 mt-6 font-serif text-3xl leading-tight tracking-tight text-amber-100 sm:text-4xl">
          How to date an escort from Hyderabad?
        </h2>
        <p className="mb-5 text-base leading-8 text-stone-300">
          In this case, the most essential thing that one needs to know about
          dating an escort from Hyderabad is communication. First of all you
          must put your WANTS and LIMITS of the relationship on the table.
          Appreciate their work and be polite to them. Go deeper than the
          physical level, and try to care about them and their lives.
        </p>
        <p className="mb-5 text-base leading-8 text-stone-300">
          Third, schedule a date that would like to go for, and it has to be one
          that you both enjoy. It could be a candle light dinner at a fine
          dining restaurant or staying at home – but whatever it is, make sure
          the environment is good for the both of you. Communicate with the
          people, let the interaction happen and learn what both of you like.
        </p>
        <p className="mb-5 text-base leading-8 text-stone-300">
          Lastly, make sure that you respect each other’s decision in the course
          of the date. Get attention to the things that they are thinking and
          feeling and let them express without any prohibition. If you are
          genuine and real in making the experience happen, it opens a door to a
          different level of relationship beyond the usual dating.
        </p>
      </div>
      <Areas />
      <FAQ />
    </div>
  );
}

export default Profile;
