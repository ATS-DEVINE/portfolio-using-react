import profile from "./assets/profile.png"

function Portfolio(){
  return(
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sunand Kumar Gupta</h1>
          <p className="text-xl mb-8">Welcome To my Portfolio | I'm a Java Full Stack Developer | Oracle Certified</p>
          <div className="flex justify-center">
            <img 
              src={profile} 
              alt="My Image" 
              className="rounded-full border-4 border-white shadow-lg"
              height="200" 
              width="200" 
            />
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-md py-6">
        <div className="max-w-6xl mx-auto text-center">
          <a 
            href="https://github.com/ATS-DEVINE/ATS-DEVINE" 
            className="text-blue-600 hover:text-blue-800 font-semibold mx-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
          <span className="text-gray-400">|</span>
          <a 
            href="https://www.linkedin.com/in/sunand-kumar-gupta-9a68613a6/" 
            className="text-blue-600 hover:text-blue-800 font-semibold mx-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </a>
          <span className="text-gray-400">|</span>
          <a 
            href="https://leetcode.com/u/Sunand_/" 
            className="text-blue-600 hover:text-blue-800 font-semibold mx-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            LEETCODE
          </a>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-blue-500 pb-2">Projects</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">▶</span>
                <div>
                  <strong className="text-lg">Weather Application</strong> – Real-time weather information using APIs.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">▶</span>
                <div>
                  <strong className="text-lg">Fire Alarm</strong> – Fire detection system using sensors and alerts.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-blue-500 mr-2">▶</span>
                <div>
                  <strong className="text-lg">Water Irrigation System using IoT</strong> – Smart irrigation based on soil moisture.
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-green-500 pb-2">Skills</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-green-100 rounded-lg p-4 text-center">
                <span className="font-semibold text-green-800">Java</span>
              </div>
              <div className="bg-green-100 rounded-lg p-4 text-center">
                <span className="font-semibold text-green-800">SpringBoot</span>
              </div>
              <div className="bg-green-100 rounded-lg p-4 text-center">
                <span className="font-semibold text-green-800">HTML</span>
              </div>
              <div className="bg-green-100 rounded-lg p-4 text-center">
                <span className="font-semibold text-green-800">CSS</span>
              </div>
              <div className="bg-green-100 rounded-lg p-4 text-center">
                <span className="font-semibold text-green-800">Python</span>
              </div>
              <div className="bg-green-100 rounded-lg p-4 text-center">
                <span className="font-semibold text-green-800">C/C++</span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-purple-500 pb-2">Education</h3>
          <div className="bg-white rounded-lg shadow-md p-6 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-purple-100">
                  <th className="border border-gray-300 px-4 py-2 text-left">Course</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Specialization</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Institute</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Year</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">B.Tech</td>
                  <td className="border border-gray-300 px-4 py-2">General CSE</td>
                  <td className="border border-gray-300 px-4 py-2">Chandigarh University</td>
                  <td className="border border-gray-300 px-4 py-2">2028</td>
                  <td className="border border-gray-300 px-4 py-2 font-semibold text-green-600">A+</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">12th</td>
                  <td className="border border-gray-300 px-4 py-2">Science</td>
                  <td className="border border-gray-300 px-4 py-2">KVS</td>
                  <td className="border border-gray-300 px-4 py-2">2024</td>
                  <td className="border border-gray-300 px-4 py-2 font-semibold text-green-600">A+</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">10th</td>
                  <td className="border border-gray-300 px-4 py-2">Science</td>
                  <td className="border border-gray-300 px-4 py-2">KVS</td>
                  <td className="border border-gray-300 px-4 py-2">2022</td>
                  <td className="border border-gray-300 px-4 py-2 font-semibold text-green-600">A+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-red-500 pb-2">Contact Me</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <form className="max-w-2xl mx-auto">
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Full Name:</label>
                <input 
                  type="text" 
                  id="name"
                  placeholder="Enter your name" 
                  required 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email Address:</label>
                <input 
                  type="email" 
                  id="email"
                  placeholder="Enter your email" 
                  required 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Message:</label>
                <textarea 
                  id="message"
                  rows="5" 
                  placeholder="Write your message here..." 
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white py-8 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-4">
            <h3 className="text-xl font-semibold mb-2">Contact Information</h3>
            <p className="text-gray-300">Email: sunandkumar2007@example.com</p>
            <p className="text-gray-300">Phone: +91 9157409882</p>
            <p className="text-gray-300">Location: India</p>
          </div>
          <div className="border-t border-gray-600 pt-4">
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Portfolio