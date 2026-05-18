import React from "react";
import { Link } from "react-router-dom";

import {
  FaNewspaper,
  FaMoon,
  FaMobileAlt,
  FaBolt,
  FaGlobe,
  FaSearch,
} from "react-icons/fa";

const Home = (props) => {

  const categories = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];

  return (

    <div
      style={{
        backgroundColor:
          props.mode === "dark"
            ? "#0f172a"
            : "#f8fafc",

        color:
          props.mode === "dark"
            ? "white"
            : "#111827",

        minHeight: "100vh",
      }}
    >

      {/* HERO SECTION */}

      <section
        className="d-flex flex-column justify-content-center align-items-center text-center"
        style={{
          minHeight: "90vh",

          background:
            props.mode === "dark"
              ? "linear-gradient(135deg,#0f172a,#1e293b)"
              : "linear-gradient(135deg,#2563eb,#60a5fa)",

          color: "white",

          padding: "40px 20px",
        }}
      >

        <h1
          style={{
            fontSize: "4rem",
            fontWeight: "bold",
          }}
        >
          📰 NewsMonkey
        </h1>

        <p
          style={{
            maxWidth: "700px",
            marginTop: "20px",
            fontSize: "1.2rem",
          }}
        >
          Stay updated with breaking news from
          Business, Sports, Technology,
          Entertainment, Health, Science and more.
        </p>

        {/* BUTTON */}

        <Link
          to="/general"
          className="btn btn-light btn-lg mt-4 px-4"
        >
          Explore News
        </Link>

      </section>

      {/* CATEGORIES SECTION */}

      <section className="container py-5">

        <h2 className="text-center mb-5 fw-bold">
          Explore Categories
        </h2>

        <div className="row g-4">

          {categories.map((category) => (

            <div
              className="col-md-4"
              key={category}
            >

              <Link
                to={`/${category.toLowerCase()}`}
                className="text-decoration-none"
              >

                <div
                  className={`card h-100 shadow border-0 ${
                    props.mode === "dark"
                      ? "bg-dark text-light"
                      : "bg-white text-dark"
                  }`}
                  style={{
                    borderRadius: "20px",
                    transition: "0.3s",
                    cursor: "pointer",
                  }}
                >

                  <div className="card-body text-center p-5">

                    <FaNewspaper
                      size={40}
                      className="mb-3"
                    />

                    <h4>{category}</h4>

                    <p className="mt-3">
                      Read latest{" "}
                      {category.toLowerCase()} news
                      from around the world.
                    </p>

                  </div>

                </div>

              </Link>

            </div>

          ))}

        </div>

      </section>

      {/* FEATURES SECTION */}

      <section
        className="py-5"
        style={{
          backgroundColor:
            props.mode === "dark"
              ? "#1e293b"
              : "#e2e8f0",
        }}
      >

        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Why Choose NewsMonkey?
          </h2>

          <div className="row g-4">

            {/* FEATURE 1 */}

            <div className="col-md-4">
              <div className="text-center p-4">

                <FaBolt
                  size={45}
                  className="mb-3"
                />

                <h4>Fast Updates</h4>

                <p>
                  Get real-time headlines instantly
                  using News API.
                </p>

              </div>
            </div>

            {/* FEATURE 2 */}

            <div className="col-md-4">
              <div className="text-center p-4">

                <FaMoon
                  size={45}
                  className="mb-3"
                />

                <h4>Dark Mode</h4>

                <p>
                  Enjoy comfortable reading
                  experience with dark mode support.
                </p>

              </div>
            </div>

            {/* FEATURE 3 */}

            <div className="col-md-4">
              <div className="text-center p-4">

                <FaMobileAlt
                  size={45}
                  className="mb-3"
                />

                <h4>Responsive Design</h4>

                <p>
                  Fully mobile-friendly design
                  for all screen sizes.
                </p>

              </div>
            </div>

            {/* FEATURE 4 */}

            <div className="col-md-4">
              <div className="text-center p-4">

                <FaSearch
                  size={45}
                  className="mb-3"
                />

                <h4>Easy Navigation</h4>

                <p>
                  Browse categories quickly
                  with simple navigation.
                </p>

              </div>
            </div>

            {/* FEATURE 5 */}

            <div className="col-md-4">
              <div className="text-center p-4">

                <FaGlobe
                  size={45}
                  className="mb-3"
                />

                <h4>Worldwide News</h4>

                <p>
                  Explore international headlines
                  from multiple categories.
                </p>

              </div>
            </div>

            {/* FEATURE 6 */}

            <div className="col-md-4">
              <div className="text-center p-4">

                <FaNewspaper
                  size={45}
                  className="mb-3"
                />

                <h4>Clean UI</h4>

                <p>
                  Simple and attractive interface
                  for better reading experience.
                </p>

              </div>
            </div>

          </div>

        </div>

      </section>

      {/* STATS SECTION */}

      <section className="container py-5">

        <div className="row text-center g-4">

          <div className="col-md-3">
            <h1 className="fw-bold">7+</h1>
            <p>News Categories</p>
          </div>

          <div className="col-md-3">
            <h1 className="fw-bold">24/7</h1>
            <p>Live Headlines</p>
          </div>

          <div className="col-md-3">
            <h1 className="fw-bold">1000+</h1>
            <p>Articles Daily</p>
          </div>

          <div className="col-md-3">
            <h1 className="fw-bold">100%</h1>
            <p>Responsive Design</p>
          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer
        className="text-center py-4"
        style={{
          backgroundColor:
            props.mode === "dark"
              ? "#020617"
              : "#cbd5e1",
        }}
      >

        <h5>NewsMonkey</h5>

        <p className="mb-0">
          © 2026 NewsMonkey |
          Built with React & News API
        </p>

      </footer>

    </div>
  );
};

export default Home;