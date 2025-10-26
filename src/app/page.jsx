export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 py-6">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-2xl font-bold">Khushi Pal</h1>
          <p className="text-gray-400 mt-1">
            Python Backend and Full-Stack Developer
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            I build secure APIs,
            <br />
            scalable web apps, and
            <br />
            <span className="text-blue-400">AI-driven tools.</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl">
            Passionate about backend architecture, real-time systems, and
            open-source development. Creating end-to-end solutions that matter.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-8">About</h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-300 mb-4">
                I'm a Computer Science and Engineering student specializing in
                Artificial Intelligence at Galgotias College of Engineering and
                Technology. I love building end-to-end systems from API design
                to front-end interfaces  with a focus on performance,
                reliability, and clean architecture.
              </p>
              <p className="text-gray-300">
                I've worked on real-world problems during internships at DRDO
                (ISSA) and IBM, gaining strong exposure to data processing,
                automation, and AI.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-blue-400">Technical Skills</h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-2 text-white">Languages</h5>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Python
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Java
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      JavaScript
                    </span>
                  </div>
                </div>
                <div>
                  <h5 className="font-semibold mb-2 text-white">
                    Frameworks/Tools
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      FastAPI
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Node.js
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Express.js
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      React.js
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Spring Boot
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Tailwind CSS
                    </span>
                  </div>
                </div>
                <div>
                  <h5 className="font-semibold mb-2 text-white">Databases</h5>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      PostgreSQL
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      MySQL
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      MongoDB
                    </span>
                  </div>
                </div>
                <div>
                  <h5 className="font-semibold mb-2 text-white">AI/ML</h5>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      RAG
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      LangChain
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      GROQ API
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      NLP
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Hugging Face
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12">Experience</h3>
          <div className="space-y-8">
            <div className="border-l-4 border-blue-400 pl-6">
              <h4 className="text-xl font-bold text-blue-400">Python Intern</h4>
              <p className="text-gray-400 mb-2">DRDO (ISSA)</p>
              <p className="text-gray-300">
                Built a multi-core data processing framework reducing runtime
                from hours to minutes.
              </p>
            </div>
            <div className="border-l-4 border-blue-400 pl-6">
              <h4 className="text-xl font-bold text-blue-400">
                IBM Internship program
              </h4>
              <p className="text-gray-400 mb-2">IBM CSRBOX</p>
              <p className="text-gray-300">
                Led a 4-member team delivering AI-driven data insights using IBM
                tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-12">Selected Work</h3>
          <div className="space-y-16">
            {/* Project 1 - PATIENT SYSTEM */}
            <div className="border-b border-gray-800 pb-16">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h4 className="text-2xl font-bold mb-4">Patient-Care System</h4>
                  <p className="text-gray-300 mb-6">
                    A full-stack web application for managing patient care.
                    Features user authentication, appointment scheduling,
                    and real-time notifications.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Java
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Spring Boot
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      PostgreSQL
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Docker
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href="https://github.com/khushipy/Patient-Care-System"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white border border-gray-600 px-6 py-2 hover:bg-gray-600 transition-colors"
                    >
                      View Code
                    </a>
                  </div>
                </div>
                <div className="bg-gray-800 h-64 rounded-lg flex items-center justify-center">
                  <img
                    src="https://e1a4c9d0d2f9f737c5e1.ucr.io/-/preview/https://api.urlbox.io/v1/NTYqWgJv5s0qDIxN/jpeg?url=https%3A%2F%2Fgithub.com%2Fkhushipy%2FPatient-Care-System&full_page=true&width=1024&max_height=2048&quality=80"
                    alt="Patient-Care System Project"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
            {/* Project 2 - Dearly */}
            <div className="border-b border-gray-800 pb-16">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="md:order-2">
                  <h4 className="text-2xl font-bold mb-4">Dearly</h4>
                  <p className="text-gray-300 mb-6">
                    Full-stack real-time chat and note-taking platform with JWT
                    authentication and Socket.IO. Features secure messaging,
                    collaborative note-taking, and real-time synchronization.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Node.js
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Express.js
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Socket.IO
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      JWT
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      MongoDB
                    </span>
                  </div>
                  <a
                    href="https://github.com/khushipy/Dearly"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white border border-gray-600 px-6 py-2 hover:bg-gray-600 transition-colors"
                  >
                    View Project
                  </a>
                </div>
                <div className="bg-gray-800 h-64 rounded-lg flex items-center justify-center md:order-1">
                  <img
                    src="https://e1a4c9d0d2f9f737c5e1.ucr.io/-/preview/https://api.urlbox.io/v1/NTYqWgJv5s0qDIxN/jpeg?url=https%3A%2F%2Fgithub.com%2Fkhushipy%2FDearly&full_page=true&width=1024&max_height=2048&quality=80"
                    alt="Dearly Project"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
            {/* Project 1 - SmartCivics */}
            <div className="border-b border-gray-800 pb-16">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h4 className="text-2xl font-bold mb-4">SmartCivics</h4>
                  <p className="text-gray-300 mb-6">
                    Generative AI chatbot for legal Q&A using RAG and LangChain.
                    AI-powered platform designed to make constitutional law and
                    civic education more accessible, engaging, and practical.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      RAG
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      LangChain
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      GROQ API
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Streamlit
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href="https://smartcivics-dyxmv9wjjbz3fsw65jwuld.streamlit.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 border border-blue-400 px-6 py-2 hover:bg-blue-400 hover:text-black transition-colors"
                    >
                      Live Demo
                    </a>
                    <a
                      href="https://github.com/khushipy/SmartCivics"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white border border-gray-600 px-6 py-2 hover:bg-gray-600 transition-colors"
                    >
                      View Code
                    </a>
                  </div>
                </div>
                <div className="bg-gray-800 h-64 rounded-lg flex items-center justify-center">
                  <img
                    src="https://e1a4c9d0d2f9f737c5e1.ucr.io/-/preview/https://api.urlbox.io/v1/NTYqWgJv5s0qDIxN/jpeg?url=https%3A%2F%2Fgithub.com%2Fkhushipy%2FSmartCivics&full_page=true&width=1024&max_height=2048&quality=80"
                    alt="SmartCivics Project"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Project 3 - Secure File Sharing API */}
            <div>
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h4 className="text-2xl font-bold mb-4">
                    Secure File Sharing API
                  </h4>
                  <p className="text-gray-300 mb-6">
                    FastAPI-based system for encrypted file transfer with
                    role-based access and email verification. Features secure
                    file uploads, encrypted download links, and comprehensive
                    user management.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      FastAPI
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      PostgreSQL
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      Encryption
                    </span>
                    <span className="px-3 py-1 bg-gray-800 text-blue-400 text-sm rounded">
                      JWT
                    </span>
                  </div>
                  <a
                    href="https://github.com/khushipy/secure-file-sharing-api"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white border border-gray-600 px-6 py-2 hover:bg-gray-600 transition-colors"
                  >
                    View Project
                  </a>
                </div>
                <div className="bg-gray-800 h-64 rounded-lg flex items-center justify-center">
                  <img
                    src="https://e1a4c9d0d2f9f737c5e1.ucr.io/-/preview/https://api.urlbox.io/v1/NTYqWgJv5s0qDIxN/jpeg?url=https%3A%2F%2Fgithub.com%2Fkhushipy%2Fsecure-file-sharing-api%2F&full_page=true&width=1024&max_height=2048&quality=80"
                    alt="Secure File Sharing API"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Achievements Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Education */}
            <div>
              <h3 className="text-3xl font-bold mb-8">Education</h3>
              <div className="space-y-6">
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-xl font-bold text-blue-400 mb-2">
                    B.Tech in CSE (AI)
                  </h4>
                  <p className="text-gray-300 mb-1">
                    Galgotias College of Engineering and Technology
                  </p>
                  <p className="text-gray-400">2022–Present | CGPA: 8.36</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-lg font-bold text-white mb-2">
                    Class XII
                  </h4>
                  <p className="text-gray-300 mb-1">
                    Kendriya Vidyalaya No.6 BBSR
                  </p>
                  <p className="text-gray-400">93.8%</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-lg font-bold text-white mb-2">Class X</h4>
                  <p className="text-gray-300 mb-1">
                    Kendriya Vidyalaya No.6 BBSR
                  </p>
                  <p className="text-gray-400">94.8%</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="text-3xl font-bold mb-8">
                Achievements & Certifications
              </h3>
              <div className="space-y-4">
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-lg font-bold text-blue-400 mb-2">
                    🏆 Winner, Solving for India GFG Hackathon 2023
                  </h4>
                  <p className="text-gray-400">
                    GeeksforGeeks National Level Hackathon
                  </p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-lg font-bold text-blue-400 mb-2">
                    👥 Team Leader, Smart India Hackathon
                  </h4>
                  <p className="text-gray-400">College Level Competition</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-lg font-bold text-blue-400 mb-2">
                    🧠 LeetCode: 300+ DSA Problems
                  </h4>
                  <p className="text-gray-400">
                    1500+ Rating | Consistent Problem Solver
                  </p>
                </div>
                <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
                  <h4 className="text-lg font-bold text-blue-400 mb-2">
                    ☁️ Google Cloud Certified
                  </h4>
                  <p className="text-gray-400">Cloud Platform Expertise</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-8">
            Let's Build Something Amazing Together
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl">
            I'm always excited about new opportunities and collaborations.
            Whether it's building scalable backends, AI-driven solutions, or
            full-stack applications, let's create something impactful together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="mailto:khushipaltwt@gmail.com"
              className="bg-blue-500 text-white px-8 py-3 hover:bg-blue-600 transition-colors text-center"
            >
              Get In Touch
            </a>
            <a
              href="https://khushi-pal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-600 text-white px-8 py-3 hover:bg-gray-800 transition-colors text-center"
            >
              View Full Portfolio
            </a>
          </div>

          <div className="mt-16 pt-8 border-t border-gray-800">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <p className="text-gray-400 mb-4 sm:mb-0">
                © 2025 Khushi Pal. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a
                  href="https://www.linkedin.com/in/khushipal08/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/khushipy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://leetcode.com/u/KhushiPal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  LeetCode
                </a>
                <a
                  href="mailto:khushipaltwt@gmail.com"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  Email
                </a>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                >
                  X
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
