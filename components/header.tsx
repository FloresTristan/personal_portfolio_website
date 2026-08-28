"use client";

import { VscGithub } from "react-icons/vsc";
import { LiaFacebook } from "react-icons/lia";
import { SiGoogle } from "react-icons/si";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { FiDownload } from "react-icons/fi";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function Header() {
  const activeSection = useActiveSection();

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <div className="flex flex-col md:flex-row min-w-max justify-around md:items-center items-center md:justify-start">
          <div className="avatar w-36 md:w-36 online pb-3 md:pb-4 md:pl-2 md:mr-5">
            <div className="rounded-full bg-base-300 border border-primary">
              <img
                // src="https://img.daisyui.com/images/profile/demo/gordon@192.webp"
                src="./profile/profile.jpg"
                alt="Profile"
              />
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Michael Flores
            </h1>
            <h2 className="mt-3 text-lg font-medium tracking-tight sm:text-xl">
              Jr. Web Developer
            </h2>
          </div>
        </div>
        <p className="mt-4 max-w-xl md:max-w-xs leading-normal text-center md:text-start">
          I build modern web applications with known technologies like ReactJs/NextJs, Python and its libraries.
        </p>

        <nav className="nav hidden lg:block">
          <ul className="mt-16 w-max space-y-2">
            {[
              { href: "#about", label: "About" },
              { href: "#projects", label: "Projects" },
              { href: "#experience", label: "Experience" },
              { href: "#contact", label: "Contact" },
            ].map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`group flex items-center py-3 ${
                    activeSection === href.slice(1) ? "text-primary font-bold" : ""
                  }`}
                >
                  <span
                    className={`nav-indicator mr-4 h-px w-8 transition-all ${
                      activeSection === href.slice(1)
                        ? "w-16 bg-primary"
                        : "group-hover:w-16 group-hover:bg-primary"
                    } motion-reduce:transition-none`}
                  ></span>
                  <span
                    className={`nav-text text-xs font-bold uppercase tracking-widest ${
                      activeSection === href.slice(1)
                        ? "text-primary"
                        : "text-tertiary group-hover:text-primary"
                    }`}
                  >
                    {label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex justify-center md:justify-start">
          <a
            href="/resume/Michael_Flores_Resume_Software_Developer.pdf"
            download
            className="btn btn-primary mt-8 gap-2"
          >
            <FiDownload className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      </div>

      <ul className="mt-8 flex items-center justify-center md:ml-1 md:justify-start">
        {/* <div className="flex items-center"> */}
          <li className="m-1 md:m-0 md:mr-5 shrink-0 text-xs">
            <a
              className="block hover:text-primary transition-colors duration-200"
              href="mailto:michaeltristanflores646@gmail.com"
            >
              <span className="sr-only">Gmail</span>
              <SiGoogle className="w-6 h-6" />
            </a>
          </li>
          <li className="m-1 md:m-0 md:mr-5 shrink-0 text-xs">
            <a
              className="block hover:text-primary transition-colors duration-200"
              href="https://www.linkedin.com/in/michael-tristan-flores"
            >
              <span className="sr-only">LinkedIn</span>
              <TiSocialLinkedinCircular className="w-9 h-9" />
            </a>
          </li>
          <li className="m-1 md:m-0 md:mr-5 shrink-0 text-xs">
            <a
              className="block hover:text-primary transition-colors duration-200"
              href="https://github.com/FloresTristan"
            >
              <span className="sr-only">Github</span>
              <VscGithub className="w-7 h-7" />
            </a>
          </li>
          <li className="m-1 md:m-0 md:mr-5 shrink-0 text-xs">
            <a
              className="block hover:text-primary transition-colors duration-200"
              href="https://facebook.com/michaeltristan.flores"
            >
              <span className="sr-only">FaceBook</span>
              <LiaFacebook className="w-9 h-9" />
            </a>
          </li>
        {/* </div> */}
      </ul>
    </header>
  );
}