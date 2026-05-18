import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      <div className="card shadow-lg p-4">
        <h1 className="text-center mb-4">About newsmonkey 🐵</h1>

        <p className="lead text-center">
          NewsMonkey is your one-stop destination for the latest and most
          reliable news from around the world.
        </p>

        <hr />

        <h3>📰 What is NewsMonkey?</h3>

        
        <p>
          NewsMonkey is a modern news web application built using React and
          Bootstrap. It provides real-time news updates across multiple
          categories like Business, Technology, Sports, Health, and Entertainment.
        </p>

        <h3>🚀 Features</h3>

        <ul>
          <li>Latest breaking news from trusted sources</li>
          <li>Category-wise news filtering</li>
          <li>Responsive and clean UI</li>
          <li>Fast loading using React</li>
          <li>Easy navigation</li>
        </ul>

        <h3>🛠️ Technologies Used</h3>

        <ul>
          <li>React JS</li>
          <li>Bootstrap 5</li>
          <li>News API</li>
          <li>JavaScript (ES6)</li>
        </ul>

        <h3>🎯 Our Mission</h3>

        <p>
          Our mission is to deliver fast, accurate, and unbiased news to users in
          a simple and user-friendly interface.
        </p>

        <h3>👨‍💻 Developer</h3>
        <p>
          This project is developed by <strong>Mahesh Konnur</strong> as part of
          learning and building real-world web applications using modern
          technologies.
        </p>

        <div className="text-center mt-4">
          <a
            href="/"
            className="btn btn-primary"
          >
            Back to Home
          </a>
        </div>

        
      </div>
    </div>
  );
};

export default About;
