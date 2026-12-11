import React from "react";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { contactLinks } from "../data/contact";

const iconByLabel = {
  "Email Me": Mail,
  Github: FaGithub,
  Linkedin: FaLinkedin,
};

const ContactLink = ({ link, extraClassName }) => {
  const Icon = iconByLabel[link.label] || FaLinkedin;
  const isExternal = /^https?:\/\//.test(link.href);

  return (
    <a
      href={link.href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`flex items-center justify-center ${extraClassName} ${link.className}`}
    >
      <Icon className="w-5 h-5 mr-2" />
      {link.label}
    </a>
  );
};

const Contact = ({ hasAnimated = {} }) => {
  const [primaryLink, ...otherLinks] = contactLinks ?? [];

  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className={`transition-all duration-1000 delay-500 ${hasAnimated.contact ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects.
            Feel free to reach out if you'd like to collaborate or just say
            hello!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
            {primaryLink && (
              <ContactLink
                link={primaryLink}
                extraClassName="w-full sm:w-auto"
              />
            )}
            {otherLinks.length > 0 && (
              <div className="flex gap-4 sm:gap-8">
                {otherLinks.map((link, index) => (
                  <ContactLink
                    key={index}
                    link={link}
                    extraClassName="flex-1 sm:flex-none"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
