import KeywordPage from "./pages/KeywordPage";
import { topics } from "./seo/keywordData.js";
import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./component/Login";
import Nav from "./component/Nav";
import AllProfile from "./pages/AllProfile";
import Location from "./component/Location";
import About from "./pages/About";
import Button from "./component/Button";
import GoToTop from "./component/GoToTop/GoToTop";
import Alert from "./component/Alert";
import FAQ from "./component/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";

import SEOManager from "./seo/SEOManager";

import { Analytics } from "@vercel/analytics/react";

// Import individual location pages
import JubileeHills from "./pages/locations/Jubilee-hills";
import Amberpet from "./pages/locations/Amberpet";
import HitechCity from "./pages/locations/hitech-city";
import Begumpet from "./pages/locations/Begumpet";
import HussainSagar from "./pages/locations/HussainSagar";
import Kondapur from "./pages/locations/Kondapur";
import Manikonda from "./pages/locations/Manikonda";
import Gachibowli from "./pages/locations/Gachibowli";
import Charminar from "./pages/locations/Charminar";
import Musheerabad from "./pages/locations/Musheerabad";
import Miyapur from "./pages/locations/Miyapur";
import Himayatnagar from "./pages/locations/Himayatnagar";
import Kukatpally from "./pages/locations/Kukatpally";
import LbNagar from "./pages/locations/LbNagar";
import Mallampet from "./pages/locations/Mallampet";
import WarangalHighway from "./pages/locations/WarangalHighway";
import Bowrampet from "./pages/locations/Bowrampet";
import Shaikpet from "./pages/locations/Shaikpet";
import Secunderabad from "./pages/locations/Secunderabad";
import Kollur from "./pages/locations/Kollur";
import Narsapur from "./pages/locations/Narsapur";
import Shahbaad from "./pages/locations/Shahbaad";
import Dhoolpet from "./pages/locations/Dhoolpet";
import JamBagh from "./pages/locations/JamBagh";

const App = () => {
  return (
    <div className="bg-black">
      <SEOManager />

      <Navbar />
      <Routes>
        {topics.map((t) => (
          <Route
            key={t.path}
            path={t.path}
            element={<KeywordPage key={t.path} page={t} />}
          />
        ))}
        {/* Existing pages */}
        <Route path="/" element={<Home />} />

        <Route path="/profile/:profileId" element={<Profile />} />

        <Route path="/all-profile" element={<AllProfile />} />

        <Route path="/locations" element={<Location />} />

        <Route path="/about" element={<About />} />

        <Route path="/faqs" element={<FAQ />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        {/* Individual location pages */}
        <Route path="/locations/jubilee-hills" element={<JubileeHills />} />

        <Route path="/locations/amberpet" element={<Amberpet />} />

        <Route path="/locations/hitech-city" element={<HitechCity />} />

        <Route path="/locations/begumpet" element={<Begumpet />} />

        <Route path="/locations/hussain-sagar" element={<HussainSagar />} />

        <Route path="/locations/kondapur" element={<Kondapur />} />

        <Route path="/locations/manikonda" element={<Manikonda />} />

        <Route path="/locations/gachibowli" element={<Gachibowli />} />

        <Route path="/locations/charminar" element={<Charminar />} />

        <Route path="/locations/musheerabad" element={<Musheerabad />} />

        <Route path="/locations/miyapur" element={<Miyapur />} />
        <Route path="/locations/himayatnagar" element={<Himayatnagar />} />
        <Route path="/locations/kukatpally" element={<Kukatpally />} />
        <Route path="/locations/lb-nagar" element={<LbNagar />} />
        <Route path="/locations/mallampet" element={<Mallampet />} />
        <Route
          path="/locations/warangal-highway"
          element={<WarangalHighway />}
        />
        <Route path="/locations/bowrampet" element={<Bowrampet />} />
        <Route path="/locations/shaikpet" element={<Shaikpet />} />
        <Route path="/locations/secunderabad" element={<Secunderabad />} />
        <Route path="/locations/kollur" element={<Kollur />} />
        <Route path="/locations/narsapur" element={<Narsapur />} />
        <Route path="/locations/shahbaad" element={<Shahbaad />} />
        <Route path="/locations/dhoolpet" element={<Dhoolpet />} />
        <Route path="/locations/jam-bagh" element={<JamBagh />} />
      </Routes>

      <Footer />
      <GoToTop />
      <Button />
    </div>
  );
};

export default App;
