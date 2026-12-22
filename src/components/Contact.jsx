import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";

const contactLinks = [
  {
    href: "mailto:your.pramodsuthar41@gmail.com",
    label: "Email Me",
    icon: Mail,
    className:
      "bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium",
  },
  {
    href: "https://github.com/pramodsuthar41",
    label: "GitHub",
    icon: Github,
    className:
      "border border-black text-black px-4 py-2 rounded-lg hover:bg-black hover:text-white transition-colors text-sm font-medium",
  },
  {
    href: "https://www.linkedin.com/in/pramod-suthar-1b3522339/",
    label: "LinkedIn",
    icon: Linkedin,
    className:
      "border border-black text-black px-4 py-2 rounded-lg hover:bg-black hover:text-white transition-colors text-sm font-medium",
  },
];

// Contact Link Component
const ContactLink = ({ link, extraClassName = "" }) => {
  const Icon = link.icon;
  const isExternal = /^https?:\/\//.test(link.href);

  return (
    <a
      href={link.href}
      aria-label={link.label}
      {...(isExternal
        ? {
            target: "_blank",
            rel: "noopener noreferrer",
          }
        : {})}
      className={`flex items-center justify-center ${extraClassName} ${link.className}`}
    >
      <Icon className="w-5 h-5 mr-2" />
      {link.label}
    </a>
  );
};

// Contact Component
const Contact = ({ hasAnimated = {} }) => {
  const [primaryLink, ...otherLinks] = contactLinks;

  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className={`transition-all duration-1000 delay-500 ${
            hasAnimated.contact
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Heading */}
          <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>

          {/* Description */}
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects.
            Feel free to reach out if you'd like to collaborate or just say
            hello!
          </p>

          {/* Contact Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8">
            {/* Primary Contact */}
            {primaryLink && (
              <ContactLink
                link={primaryLink}
                extraClassName="w-full sm:w-auto"
              />
            )}

            {/* Social Contact Links */}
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
