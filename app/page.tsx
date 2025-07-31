import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black">
      {/* Main Container */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-800">
          {/* Navigation */}
          <nav className="px-8 py-6 border-b border-gray-800">
            <div className="flex justify-between items-center">
              <Link href="#home" className="text-2xl font-bold text-white">
                Portfolio
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link
                  href="#home"
                  className="text-gray-300 hover:text-orange-accent font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-accent after:transition-all after:duration-300 hover:after:w-full"
                >
                  Home
                </Link>
                <Link
                  href="#about"
                  className="text-gray-300 hover:text-orange-accent font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-accent after:transition-all after:duration-300 hover:after:w-full"
                >
                  About
                </Link>
                <Link
                  href="#skills"
                  className="text-gray-300 hover:text-orange-accent font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-accent after:transition-all after:duration-300 hover:after:w-full"
                >
                  Skills
                </Link>
                <Link
                  href="#projects"
                  className="text-gray-300 hover:text-orange-accent font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-accent after:transition-all after:duration-300 hover:after:w-full"
                >
                  Works
                </Link>
                <Link
                  href="#contact"
                  className="text-gray-300 hover:text-orange-accent font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-accent after:transition-all after:duration-300 hover:after:w-full"
                >
                  Contact
                </Link>
              </div>
            </div>
          </nav>

          {/* Hero Section */}
          <section id="home" className="px-8 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">Hi,</h1>
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                    I'm <span className="text-orange-accent">Andrei</span>
                  </h1>
                  <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">An IT Student</h2>
                </div>
                <Button
                  size="lg"
                  className="bg-orange-accent hover:bg-orange-accent/90 text-white px-8 py-3 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  asChild
                >
                  <Link href="#contact">Contact</Link>
                </Button>
                {/* Social Links */}
                <div className="flex space-x-6 pt-4">
                  <Link
                    href="https://www.linkedin.com/in/raphaelandreiabad/"
                    className="text-gray-400 hover:text-orange-accent transition-colors duration-300"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </Link>
                  <Link
                    href="https://github.com/Nyakiraa"
                    className="text-gray-400 hover:text-orange-accent transition-colors duration-300"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </Link>
                  <Link
                    href="https://mail.google.com/mail/u/0/"
                    className="text-gray-400 hover:text-orange-accent transition-colors duration-300"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
              {/* Right Content - Profile Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  {/* Orange blob background */}
                  <div className="w-80 h-80 bg-orange-accent blob-shape absolute top-4 left-4"></div>
                  {/* Profile image */}
                  <div className="relative z-10 w-80 h-80 rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl">
                    <Image
                      src="/new-profile.jpeg"
                      alt="Andrei - IT Student"
                      width={320}
                      height={320}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="px-8 py-16 bg-gray-800/50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-accent/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-accent/3 rounded-full blur-2xl"></div>
            <div className="max-w-6xl mx-auto relative z-10">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-orange-accent/10 px-4 py-2 rounded-full mb-4">
                  <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse"></div>
                  <span className="text-orange-accent text-sm font-medium">ABOUT ME</span>
                </div>
                <h2 className="text-5xl font-bold text-white mb-6">
                  Learning & Building <span className="text-orange-accent">Tomorrow</span>
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                  IT student at Ateneo de Naga University passionate about creating innovative solutions and learning
                  new technologies
                </p>
              </div>
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Main content */}
                <div className="lg:col-span-2 space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                          <svg
                            className="w-6 h-6 text-orange-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Learning Philosophy</h3>
                          <p className="text-gray-300 leading-relaxed">
                            I believe in learning by doing. Every project is an opportunity to explore new technologies
                            and push my boundaries as a developer.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-6 h-6 text-orange-accent"
                          >
                            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
                            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
                            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
                            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Design Mindset</h3>
                          <p className="text-gray-300 leading-relaxed">
                            User experience is at the heart of everything I create. I focus on building interfaces that
                            are both functional and delightful.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                          <svg
                            className="w-6 h-6 text-orange-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Academic Excellence</h3>
                          <p className="text-gray-300 leading-relaxed">
                            Studying at Ateneo de Naga University has given me a strong foundation in IT principles and
                            practical application of technology.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                          <svg
                            className="w-6 h-6 text-orange-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">Future-Focused</h3>
                          <p className="text-gray-300 leading-relaxed">
                            Always eager to learn emerging technologies and contribute to open-source projects while
                            building my portfolio.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">3+</div>
                      <div className="text-gray-400 text-sm">Years Learning</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">10+</div>
                      <div className="text-gray-400 text-sm">Projects Built</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">7+</div>
                      <div className="text-gray-400 text-sm">Languages</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">100%</div>
                      <div className="text-gray-400 text-sm">Passion</div>
                    </div>
                  </div>
                </div>
                {/* Side info */}
                <div className="space-y-6">
                  <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-orange-accent/20 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-5 h-5 text-orange-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Get In Touch</h3>
                          <p className="text-sm text-gray-400">Contact Me</p>
                        </div>
                      </div>
                      <Button className="w-full bg-orange-accent hover:bg-orange-accent/90">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        raphaelandreiabad@gmail.com
                      </Button>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Quick Facts</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">University</span>
                          <span className="text-white text-sm">Ateneo de Naga</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Course</span>
                          <span className="text-white">IT Student</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Availability</span>
                          <span className="text-green-400">Open to Internships</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Focus</span>
                          <span className="text-white">Full Stack</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="px-8 py-16 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-72 h-72 bg-orange-accent/5 rounded-full blur-3xl"></div>
            <div className="absolute top-0 right-1/4 w-48 h-48 bg-orange-accent/3 rounded-full blur-2xl"></div>
            <div className="max-w-6xl mx-auto relative z-10">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-orange-accent/10 px-4 py-2 rounded-full mb-4">
                  <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse"></div>
                  <span className="text-orange-accent text-sm font-medium">SKILLS & EXPERTISE</span>
                </div>
                <h2 className="text-5xl font-bold text-white mb-6">
                  Technologies I'm <span className="text-orange-accent">Learning</span>
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                  Building expertise through hands-on projects and continuous learning
                </p>
              </div>
              {/* Skills Grid */}
              <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-16">
                {/* Frontend */}
                <div className="group">
                  <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-accent/20 to-orange-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            className="w-6 h-6 text-orange-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Frontend</h3>
                          <p className="text-sm text-gray-400">User Interfaces</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Next.js</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">HTML</span>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">CSS</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">JavaScript</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                {/* Backend */}
                <div className="group">
                  <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-accent/20 to-orange-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-6 h-6 text-orange-accent"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                            <path d="M2 12h20"></path>
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Backend</h3>
                          <p className="text-sm text-gray-400">Server & APIs</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Django</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Node.js</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Python</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">SQL</span>
                          <div className="flex gap-1">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            {[...Array(2)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-gray-600"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                {/* Programming Languages */}
                <div className="group">
                  <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-accent/20 to-orange-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            className="w-6 h-6 text-orange-accent"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Languages</h3>
                          <p className="text-sm text-gray-400">Programming</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Python</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">C++</span>
                          <div className="flex gap-1">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            {[...Array(2)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-gray-600"></div>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">C</span>
                          <div className="flex gap-1">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            {[...Array(2)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-gray-600"></div>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">TypeScript</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                {/* Design & Tools */}
                <div className="group">
                  <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-accent/20 to-orange-accent/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-6 h-6 text-orange-accent"
                          >
                            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
                            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
                            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
                            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">Design & Tools</h3>
                          <p className="text-sm text-gray-400">UI/UX & Development</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Figma</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Canva</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Git</span>
                          <div className="flex gap-1">
                            {[...Array(4)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-300">Vercel</span>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className="w-2 h-2 rounded-full bg-orange-accent"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              {/* Additional Skills */}
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-white mb-8">Additional Expertise</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    "Responsive Design",
                    "API Development",
                    "Database Design",
                    "Web Development",
                    "Object-Oriented Programming",
                    "Data Structures",
                    "Algorithms",
                    "Problem Solving",
                    "Software Engineering",
                    "UI/UX Design",
                  ].map((skill, index) => (
                    <Badge
                      key={index}
                      className="bg-gray-800 text-gray-300 border-gray-700 hover:bg-orange-accent/20 hover:text-orange-accent hover:border-orange-accent/30 transition-all duration-300 px-4 py-2"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section - Completely New Design */}
          <section id="projects" className="px-8 py-16 bg-gray-800/50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/4 right-0 w-80 h-80 bg-orange-accent/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-orange-accent/3 rounded-full blur-2xl"></div>

            <div className="max-w-7xl mx-auto relative z-10">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-orange-accent/10 px-4 py-2 rounded-full mb-4">
                  <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse"></div>
                  <span className="text-orange-accent text-sm font-medium">FEATURED WORK</span>
                </div>
                <h2 className="text-5xl font-bold text-white mb-6">
                  My Recent <span className="text-orange-accent">Works</span>
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                  Each project tells a story of growth, learning, and passion for creating meaningful solutions
                </p>
              </div>

              {/* Bento Box Layout */}
              <div className="grid grid-cols-12 grid-rows-6 gap-6 h-[800px] lg:h-[600px]">
                {/* Featured Project - Large */}
                <div className="col-span-12 lg:col-span-7 row-span-4 lg:row-span-6 group relative">
                  <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 shadow-2xl hover:shadow-orange-accent/10 transition-all duration-700 hover:border-orange-accent/30">
                    <div className="relative h-full">
                      <Image
                        src="/sns.jpg"
                        alt="Next.js Website - Featured Project"
                        width={800}
                        height={600}
                        className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>

                      {/* Content */}
                      <div className="relative h-full p-8 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="bg-orange-accent/20 backdrop-blur-sm rounded-2xl px-4 py-2">
                            <span className="text-orange-accent font-semibold text-sm">FEATURED PROJECT</span>
                          </div>
                          <div className="flex gap-2">
                            <div className="w-3 h-3 bg-orange-accent rounded-full animate-pulse"></div>
                            <div className="w-3 h-3 bg-orange-accent/50 rounded-full"></div>
                            <div className="w-3 h-3 bg-orange-accent/30 rounded-full"></div>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <div>
                            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-orange-accent transition-colors duration-500">
                              Sauté & Simmer
                            </h3>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6">
                              A comprehensive web catering application built with modern technologies. Features include
                              real-time ordering, user authentication, payment integration, and an admin dashboard for
                              managing orders and inventory.
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-3 mb-6">
                            {["Next.js", "React", "Tailwind CSS", "Supabase", "Vercel"].map((tech, index) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm border border-gray-600 hover:border-orange-accent/50 hover:text-orange-accent transition-all duration-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div className="flex gap-4">
                            <Link href="https://saute-simmer-website.vercel.app/" target="_blank" rel="noopener noreferrer">
                            <Button className="bg-orange-accent hover:bg-orange-accent/90 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
                              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                />
                              </svg>
                              View Live Site
                            </Button>
                            </Link>
                            <Link href="https://github.com/Nyakiraa/Saute-Simmer-Website" target="_blank" rel="noopener noreferrer">
                            <Button
                              variant="outline"
                              className="border-gray-600 text-gray-300 hover:border-orange-accent hover:text-orange-accent px-6 py-3 rounded-xl font-semibold transition-all duration-300 bg-transparent"
                            >
                              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                              </svg>
                              Source Code
                            </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project 2 - Medium */}
                <div className="col-span-12 lg:col-span-5 row-span-3 group relative">
                  <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 shadow-xl hover:shadow-orange-accent/10 transition-all duration-500 hover:border-orange-accent/30">
                    <div className="relative h-full">
                      <div className="absolute inset-0">
                        <Image
                          src="/adnupayment.png"
                          alt="Django Web Application"
                          width={400}
                          height={300}
                          className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-gray-900/20"></div>
                      </div>

                      <div className="relative h-full p-6 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="bg-orange-accent/10 backdrop-blur-sm rounded-xl px-3 py-1">
                            <span className="text-orange-accent font-medium text-xs">WEB APP</span>
                          </div>
                          <svg
                            className="w-6 h-6 text-orange-accent/60"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                            />
                          </svg>
                        </div>

                        <div className="space-y-4">
                          <h3 className="text-2xl font-bold text-white group-hover:text-orange-accent transition-colors duration-300">
                            Django Payment System
                          </h3>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            A comprehensive payment management system with user authentication, transaction tracking,
                            and PostgreSQL database integration.
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {["Django", "Python", "PostgreSQL"].map((tech, index) => (
                              <span key={index} className="px-2 py-1 bg-gray-700/50 text-gray-400 rounded-md text-xs">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4">
                          <Link href="https://github.com/Nyakiraa/Adnu-Payment-System" target="_blank" rel="noopener noreferrer">
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full border-orange-accent/50 text-orange-accent hover:bg-orange-accent hover:text-white transition-all duration-300 bg-transparent"
                          >
                            
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                            View Project
                          </Button>
                          </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project 3 - Small */}
                <div className="col-span-12 lg:col-span-5 row-span-3 group relative">
                  <div className="h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700 shadow-xl hover:shadow-orange-accent/10 transition-all duration-500 hover:border-orange-accent/30">
                    <div className="relative h-full">
                      <div className="absolute inset-0">
                        <Image
                          src="/game.png"
                          alt="C Client/Server Game"
                          width={400}
                          height={300}
                          className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-gray-900/20"></div>
                      </div>

                      <div className="relative h-full p-6 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div className="bg-orange-accent/10 backdrop-blur-sm rounded-xl px-3 py-1">
                            <span className="text-orange-accent font-medium text-xs">GAME DEV</span>
                          </div>
                          <svg
                            className="w-6 h-6 text-orange-accent/60"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        </div>

                        <div className="space-y-5">
                          <h3 className="text-2xl font-bold text-white group-hover:text-orange-accent transition-colors duration-300">
                            Multiplayer Word Game
                          </h3>
                          <p className="text-gray-300 text-sm leading-relaxed">
                            Interactive client-server word guessing game built with C and socket programming for
                            real-time multiplayer experience.
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {["C", "Sockets", "Linux"].map((tech, index) => (
                              <span key={index} className="px-2 py-1 bg-gray-700/50 text-gray-400 rounded-md text-xs">
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4">
                          <Link href="https://github.com/Nyakiraa/Snake-Up-The-Word" target="_blank" rel="noopener noreferrer">
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full border-orange-accent/50 text-orange-accent hover:bg-orange-accent hover:text-white transition-all duration-300 bg-transparent"
                          >
                            
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.30.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                            Explore Code
                          </Button>
                          </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700">
                  <h3 className="text-2xl font-bold text-white mb-4">Want to see more?</h3>
                  <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                    These are just a few highlights from my portfolio. Check out my GitHub for more projects
                   and experiments with different technologies.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="https://github.com/Nyakiraa" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-orange-accent hover:bg-orange-accent/90 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.30.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      Visit My GitHub
                    </Button>
                    </Link>
                   
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="px-8 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Want To Reach Out?</h2>
              <div className="w-20 h-1 bg-orange-accent mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-gray-300 mb-12">
                I'm always interested in new opportunities and exciting projects. Whether you have a question or just
                want to say hi, feel free to reach out!
              </p>
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <Card className="bg-gray-800 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-orange-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <CardTitle className="text-white">Email</CardTitle>
                    <CardDescription className="text-gray-300">raphaelandreiabad@gmail.com</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="bg-gray-800 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-orange-accent" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                    <CardTitle className="text-white">LinkedIn</CardTitle>
                    <CardDescription className="text-gray-300">linkedin.com/in/raphaelandreiabad/</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="bg-gray-800 border-gray-700 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-orange-accent" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                    </div>
                    <CardTitle className="text-white">GitHub</CardTitle>
                    <CardDescription className="text-gray-300">github.com/Nyakiraa</CardDescription>
                  </CardHeader>
                </Card>
              </div>
              <p className="text-center text-gray-400">© 2025 Raphael Andrei Abad. All rights reserved.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
