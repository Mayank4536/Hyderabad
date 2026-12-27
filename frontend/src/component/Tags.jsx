import React, { useMemo, useState } from "react";

import { Link, useLocation } from "react-router-dom";

import { topics, keywordGroups, normalizeKeyword } from "../seo/keywordData.js";

import { locations } from "../seo/seoData.js";

// ==========================================
// ALL KEYWORD AND LOCATION GROUPS
// ==========================================

const allGroups = [
  {
    name: "Hyderabad Directory",
    path: "/",
    type: "home",
  },

  ...topics.map((topic) => ({
    name: topic.name,
    path: topic.path,
    type: "keyword",
  })),

  ...locations.map((location) => ({
    name: location.name,
    path: `/locations/${location.slug}`,
    type: "location",
  })),
];

// ==========================================
// SEARCH DATABASE
// ==========================================

const searchDatabase = allGroups.map((group) => ({
  ...group,

  searchTerms: [group.name, ...(keywordGroups[group.path] || [])].map(
    normalizeKeyword,
  ),
}));

// ==========================================
// MAIN COMPONENT
// ==========================================

const Tags = () => {
  const { pathname } = useLocation();

  const [search, setSearch] = useState("");

  const [showAll, setShowAll] = useState(false);

  // ========================================
  // AUTOMATIC SEARCH
  // ========================================

  const filteredGroups = useMemo(() => {
    const query = normalizeKeyword(search);

    const words = query.split(" ").filter(Boolean);

    return searchDatabase.filter((group) => {
      if (group.path === pathname) {
        return false;
      }

      if (!query) {
        return true;
      }

      return group.searchTerms.some((term) =>
        words.every((word) => term.includes(word)),
      );
    });
  }, [search, pathname]);

  // ========================================
  // VISIBLE GROUPS
  // ========================================

  const visibleGroups =
    showAll || search.trim() ? filteredGroups : filteredGroups.slice(0, 12);

  return (
    <section className="hyd-premium-tags">
      <style>{`

        .hyd-premium-tags {
          background: #080808;
          color: #ffffff;
          padding: 65px 0;
          font-family: Arial, sans-serif;
        }

        .hyd-premium-tags * {
          box-sizing: border-box;
        }

        .hyd-premium-tags .ht-container {
          width: 92%;
          max-width: 1180px;
          margin: 0 auto;
        }

        .hyd-premium-tags .ht-label {
          color: #c69e55;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .hyd-premium-tags h2 {
          font-family: Georgia, serif;
          font-size: clamp(28px, 4vw, 44px);
          font-weight: 500;
          color: #f4d89c;
          line-height: 1.3;
          margin: 0 0 20px;
        }

        .hyd-premium-tags .ht-description {
          color: #bdb9b2;
          font-size: 15px;
          line-height: 1.85;
          margin-bottom: 25px;
        }

        .hyd-premium-tags .ht-line {
          width: 100%;
          height: 1px;

          background: linear-gradient(
            90deg,
            #9b763b,
            #42331e,
            transparent
          );

          margin: 30px 0;
        }

        .hyd-premium-tags .ht-search {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          max-width: 550px;
          border-bottom: 1px solid #6b512a;
          padding: 14px 0;
          margin-bottom: 30px;
        }

        .hyd-premium-tags .ht-search svg {
          color: #dfbc73;
          flex-shrink: 0;
        }

        .hyd-premium-tags .ht-search input {
          width: 100%;
          min-width: 0;
          color: #ffffff;
          background: transparent;
          border: none;
          outline: none;
          font-size: 16px;
          padding: 4px 0;
        }

        .hyd-premium-tags .ht-search input::placeholder {
          color: #93908b;
        }

        .hyd-premium-tags .ht-search:focus-within {
          border-color: #f5d58f;
        }

        .hyd-premium-tags .ht-list {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .hyd-premium-tags .ht-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 18px;
          font-size: 14px;
          line-height: 1.5;
          text-decoration: none;
          border-radius: 30px;
          border: 1px solid #4c3b21;
          background: transparent;
          color: #e5c586;
          transition: all .25s ease;
        }

        .hyd-premium-tags .ht-link:hover {
          background: #e5c586;
          color: #080808;
          border-color: #e5c586;
        }

        .hyd-premium-tags .ht-link svg {
          flex-shrink: 0;
        }

        .hyd-premium-tags .ht-more {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #e5c586;
          border: none;
          border-bottom: 1px solid #8c6935;
          padding: 8px 0;
          cursor: pointer;
          font-size: 15px;
          margin-top: 30px;
        }

        .hyd-premium-tags .ht-more:hover {
          color: #ffffff;
        }

        .hyd-premium-tags .ht-result {
          color: #aaa;
          font-size: 14px;
          margin-bottom: 20px;
        }

        @media(max-width: 600px) {

          .hyd-premium-tags {
            padding: 45px 0;
          }

          .hyd-premium-tags .ht-container {
            width: 91%;
          }

          .hyd-premium-tags .ht-label {
            letter-spacing: 2.5px;
          }

          .hyd-premium-tags .ht-list {
            gap: 10px;
          }

          .hyd-premium-tags .ht-link {
            font-size: 13px;
            padding: 9px 13px;
          }

          .hyd-premium-tags .ht-description {
            font-size: 14px;
          }

        }

      `}</style>

      <div className="ht-container">
        {/* SECTION TITLE */}

        <div className="ht-label">4UESCORT · HYDERABAD</div>

        <h2>Popular Topics & Areas</h2>

        <p className="ht-description">
          Explore Hyderabad neighbourhoods, directory categories and useful
          profile information.
        </p>

        <div className="ht-line" />

        {/* KEYWORD SEARCH */}

        <div className="ht-search">
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />

            <path d="m20 20-4-4" />
          </svg>

          <input
            type="search"
            placeholder="Search topics or Hyderabad areas..."
            aria-label="Search directory topics"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {/* SEARCH RESULTS */}

        {search.trim() && (
          <div className="ht-result" aria-live="polite">
            {filteredGroups.length} matching pages
          </div>
        )}

        {/* AUTOMATIC TAGS */}

        <ul className="ht-list">
          {visibleGroups.map((group) => (
            <li key={group.path}>
              <Link to={group.path} className="ht-link">
                {group.type === "location" && (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />

                    <circle cx="12" cy="10" r="3" />
                  </svg>
                )}

                {group.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* EMPTY RESULT */}

        {filteredGroups.length === 0 && (
          <p className="ht-result">No matching topics found.</p>
        )}

        {/* SHOW MORE */}

        {!search.trim() && filteredGroups.length > 12 && (
          <button
            type="button"
            className="ht-more"
            aria-expanded={showAll}
            onClick={() => setShowAll((previous) => !previous)}
          >
            {showAll
              ? "Show Less −"
              : `Explore All ${filteredGroups.length} Topics & Areas +`}
          </button>
        )}
      </div>
    </section>
  );
};

export default Tags;
