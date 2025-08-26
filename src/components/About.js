import React from 'react';

const About = () => {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">About iNotebook</h1>
      <div className="card shadow-sm p-4 border-0">
        <p>
          <strong>iNotebook</strong> is a modern, secure, and user-friendly online note-taking platform built with the power of the MERN stack (MongoDB, Express.js, React, and Node.js). Our goal is to provide a seamless experience for users to store, manage, and access their notes from anywhere, at any time.
        </p>

        <h4 className="mt-4">🔒 Secure & Private</h4>
        <p>
          All your notes are stored securely in the cloud and can only be accessed by you. We use token-based authentication to ensure your data remains private and protected.
        </p>

        <h4 className="mt-4">📝 Easy Note Management</h4>
        <p>
          iNotebook allows you to <strong>add, view, edit, and delete</strong> notes effortlessly. Whether you're jotting down ideas, maintaining a to-do list, or saving important information, iNotebook helps you stay organized.
        </p>

        <h4 className="mt-4">🚀 Fast & Responsive</h4>
        <p>
          With a clean and responsive UI built using React, iNotebook offers a smooth and efficient user experience across all devices.
        </p>

        <h4 className="mt-4">👨‍💻 For Developers & Learners</h4>
        <p>
          iNotebook is also a great project for learning full-stack development. It showcases how frontend and backend technologies interact securely using modern practices like REST APIs, context API for state management, and JWT-based authentication.
        </p>

        <h5 className="mt-4">🔗 Tech Stack</h5>
        <ul>
          <li><strong>Frontend:</strong> React, Bootstrap</li>
          <li><strong>Backend:</strong> Node.js, Express.js</li>
          <li><strong>Database:</strong> MongoDB</li>
          <li><strong>Authentication:</strong> JSON Web Tokens (JWT)</li>
        </ul>

        <p className="mt-4">
          Whether you're a student, professional, or someone who just wants a simple and secure way to manage notes, iNotebook is here to help.
        </p>

        <p className="text-center mt-4 mb-0"><strong>Thank you for using iNotebook!</strong></p>
      </div>
    </div>
  );
};

export default About;
