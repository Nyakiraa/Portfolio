import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { coursework, keyCoursework, profile, projectGroups, skillGroups, type Project } from "@/lib/data"

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

const navLinkClass =
  "text-gray-300 hover:text-orange-accent font-medium relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-accent after:transition-all after:duration-300 hover:after:w-full"

function SectionHeading({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="text-center mb-14">
      <div className="inline-flex items-center gap-2 bg-orange-accent/10 px-4 py-2 rounded-full mb-4">
        <div className="w-2 h-2 bg-orange-accent rounded-full animate-pulse" />
        <span className="text-orange-accent text-sm font-medium">{label}</span>
      </div>
      <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">{title}</h2>
      {children && <p className="text-lg text-gray-400 max-w-2xl mx-auto">{children}</p>}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl hover:border-orange-accent/30 overflow-hidden h-full flex flex-col">
      {project.image ? (
        <div className="relative aspect-video overflow-hidden" style={project.image.bg ? { backgroundColor: project.image.bg } : undefined}>
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={800}
            height={450}
            className={
              project.image.fit === "contain"
                ? "w-full h-full object-contain"
                : project.image.fit === "cover"
                  ? "w-full h-full object-cover"
                  : "w-full h-full object-cover opacity-60 group-hover:opacity-80"
            }
          />
          {!project.image.fit && <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />}
        </div>
      ) : null}
      <CardContent className="p-6 flex flex-col flex-1 gap-4">
        <div className="flex items-start justify-between gap-3">
          <span className="bg-orange-accent/10 text-orange-accent font-medium text-xs rounded-lg px-3 py-1">
            {project.tag}
          </span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-orange-accent">{project.title}</h3>
          {project.course && <p className="text-sm text-gray-400 mt-1">{project.course}</p>}
        </div>
        <ul className="space-y-2 text-sm text-gray-300 leading-relaxed list-disc pl-5 marker:text-orange-accent">
          {project.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mt-auto pt-2">
          {project.tech.map((t) => (
            <span key={t} className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded-md text-xs">
              {t}
            </span>
          ))}
        </div>
        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {project.links.map((l) => (
              <Button
                key={l.href}
                asChild
                size="sm"
                variant={l.kind === "live" ? "default" : "outline"}
                className={
                  l.kind === "live"
                    ? "bg-orange-accent hover:bg-orange-accent/90 text-white"
                    : "border-gray-600 text-gray-300 hover:border-orange-accent hover:text-orange-accent bg-transparent"
                }
              >
                <Link href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.kind === "live" ? <ExternalLink className="w-4 h-4 mr-2" /> : <Github className="w-4 h-4 mr-2" />}
                  {l.label}
                </Link>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function Portfolio() {
  const projectCount = projectGroups.reduce((n, g) => n + g.projects.length, 0)

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-800">
          {/* Navigation */}
          <nav className="px-6 md:px-8 py-5 border-b border-gray-800" aria-label="Main">
            <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
              <Link href="#home" className="text-2xl font-bold text-white">
                Portfolio
              </Link>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:text-base md:gap-x-8">
                {navLinks.map((l) => (
                  <Link key={l.href} href={l.href} className={navLinkClass}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Hero */}
          <section id="home" className="px-6 md:px-8 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">Hi,</h1>
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
                    I&apos;m <span className="text-orange-accent">{profile.nickname}</span>
                  </h1>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
                    BS Information Technology student
                  </h2>
                  <p className="text-lg text-gray-400 max-w-xl">
                    Ateneo de Naga University. I build systems, document them, and test them, from catering platforms
                    to security labs.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="bg-orange-accent hover:bg-orange-accent/90 text-white px-8 py-3 text-lg rounded-xl shadow-lg"
                    asChild
                  >
                    <Link href="#projects">View projects</Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-gray-600 text-gray-200 hover:border-orange-accent hover:text-orange-accent px-8 py-3 text-lg rounded-xl bg-transparent"
                    asChild
                  >
                    <Link href="#contact">Contact me</Link>
                  </Button>
                </div>
                <div className="flex space-x-6 pt-2">
                  <Link
                    href={profile.linkedin}
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-orange-accent"
                  >
                    <Linkedin className="w-6 h-6" />
                  </Link>
                  <Link
                    href={profile.github}
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-orange-accent"
                  >
                    <Github className="w-6 h-6" />
                  </Link>
                  <Link
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="text-gray-400 hover:text-orange-accent"
                  >
                    <Mail className="w-6 h-6" />
                  </Link>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="w-72 h-72 sm:w-80 sm:h-80 bg-orange-accent blob-shape absolute top-4 left-4" />
                  <div className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl">
                    <Image
                      src="/new-profile.jpeg"
                      alt="Raphael Andrei Abad"
                      width={320}
                      height={320}
                      priority
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* About */}
          <section id="about" className="px-6 md:px-8 py-16 bg-gray-800/50">
            <div className="max-w-6xl mx-auto">
              <SectionHeading label="ABOUT ME" title="What I do" />
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <p className="text-lg text-gray-300 leading-relaxed">{profile.summary}</p>
                  <p className="text-lg text-gray-300 leading-relaxed">{profile.goal}</p>
                  <div className="grid grid-cols-3 gap-6 pt-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">{projectCount}</div>
                      <div className="text-gray-400 text-sm">Projects listed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">1</div>
                      <div className="text-gray-400 text-sm">Capstone defended</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-accent mb-2">{skillGroups.length}</div>
                      <div className="text-gray-400 text-sm">Skill areas</div>
                    </div>
                  </div>
                </div>
                <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl h-fit">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Quick facts</h3>
                    <dl className="space-y-3 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-gray-400">University</dt>
                        <dd className="text-white text-right">Ateneo de Naga</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-gray-400">Program</dt>
                        <dd className="text-white text-right">BS Information Technology</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-gray-400">Looking for</dt>
                        <dd className="text-green-400 text-right">Entry-level role, internship or OJT</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-gray-400">Interests</dt>
                        <dd className="text-white text-right">Software, security, QA</dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="px-6 md:px-8 py-16">
            <div className="max-w-7xl mx-auto">
              <SectionHeading label="PROJECTS" title="My work">
                Capstone, course projects and labs, with the roles and results of each.
              </SectionHeading>
              <div className="space-y-16">
                {projectGroups.map((group) => (
                  <div key={group.heading}>
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-white">{group.heading}</h3>
                      <p className="text-gray-400 mt-1">{group.blurb}</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {group.projects.map((p) => (
                        <ProjectCard key={p.title} project={p} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-16 text-center">
                <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700">
                  <h3 className="text-2xl font-bold text-white mb-4">More on GitHub</h3>
                  <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                    Source code for most of these projects is in my repositories.
                  </p>
                  <Button
                    asChild
                    className="bg-orange-accent hover:bg-orange-accent/90 text-white px-8 py-3 rounded-xl font-semibold"
                  >
                    <Link href={profile.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5 mr-2" />
                      Visit my GitHub
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="px-6 md:px-8 py-16 bg-gray-800/50">
            <div className="max-w-6xl mx-auto">
              <SectionHeading label="SKILLS" title="Skills and tools">
                Grouped by area, based on coursework and the projects above.
              </SectionHeading>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skillGroups.map((g) => (
                  <Card key={g.title} className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-white">{g.title}</h3>
                      <p className="text-sm text-gray-400 mb-4">{g.subtitle}</p>
                      <div className="flex flex-wrap gap-2">
                        {g.items.map((s) => (
                          <Badge
                            key={s}
                            className="bg-gray-800 text-gray-300 border-gray-700 hover:bg-orange-accent/20 hover:text-orange-accent px-3 py-1"
                          >
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="px-6 md:px-8 py-16">
            <div className="max-w-4xl mx-auto">
              <SectionHeading label="EDUCATION" title="Education" />
              <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 shadow-xl">
                <CardContent className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <h3 className="text-xl font-bold text-white">{profile.school}</h3>
                    <p className="text-gray-300 text-sm sm:text-base">{profile.city}</p>
                  </div>
                  <p className="text-gray-300 italic mt-1">{profile.degree}</p>
                  <p className="text-gray-300 leading-relaxed mt-4">
                    <span className="font-semibold text-white">Relevant coursework: </span>
                    {keyCoursework.join(", ")}.
                  </p>
                  <details className="mt-4 group">
                    <summary className="cursor-pointer text-sm text-orange-accent hover:underline w-fit">
                      View full coursework
                    </summary>
                    <p className="text-gray-400 text-sm leading-relaxed mt-3">{coursework.join(", ")}.</p>
                  </details>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="px-6 md:px-8 py-16 bg-gray-800/50">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Get in touch</h2>
              <div className="w-20 h-1 bg-orange-accent mx-auto rounded-full mb-8" />
              <p className="text-xl text-gray-300 mb-12">
                I&apos;m looking for an entry-level IT role, internship or OJT placement. Send me a message and I&apos;ll
                reply as soon as I can.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {[
                  { href: `mailto:${profile.email}`, title: "Email", text: profile.email, Icon: Mail, external: false },
                  { href: profile.linkedin, title: "LinkedIn", text: profile.linkedinLabel, Icon: Linkedin, external: true },
                  { href: profile.github, title: "GitHub", text: profile.githubLabel, Icon: Github, external: true },
                ].map(({ href, title, text, Icon, external }) => (
                  <Link
                    key={title}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block"
                  >
                    <Card className="bg-gray-800 border-gray-700 shadow-xl hover:border-orange-accent/40 h-full">
                      <CardContent className="p-6 text-center">
                        <div className="w-12 h-12 bg-orange-accent/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                          <Icon className="w-6 h-6 text-orange-accent" />
                        </div>
                        <div className="text-white font-semibold">{title}</div>
                        <div className="text-gray-300 text-sm break-all mt-1">{text}</div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
              <p className="text-center text-gray-400">© 2025 {profile.name}. All rights reserved.</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
