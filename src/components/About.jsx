import {
  Code,
  Palette,
  Smartphone,
  Zap,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

const About = ({ hasAnimated }) => {
  // Social Links
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/pramodsuthar41",
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/pramod-suthar-1b3522339/",
      icon: Linkedin,
    },
    {
      name: "Email",
      url: "mailto:your.pramodsuthar41@gmail.com",
      icon: Mail,
    },
  ];

  // Features
  const features = [
    {
      icon: Code,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code following best practices",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating intuitive interfaces with attention to detail",
    },
    {
      icon: Smartphone,
      title: "Responsive",
      description:
        "Mobile-first approach ensuring great experience on all devices",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing for fast load times and smooth interactions",
    },
  ];

  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 delay-200 ${
            hasAnimated.about
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section Heading */}
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About Description */}
            <div>
              <p className="text-lg text-gray-700 mb-6">
                I'm an enthusiastic and passionate Software Developer with a
                strong foundation in web development. I specialize in React,
                JavaScript, C#, ASP.NET Core, and MS SQL Server, and enjoy
                building responsive, user-friendly, and scalable web
                applications.
              </p>

              <p className="text-lg text-gray-700 mb-6">
                As a fresher, I'm eager to apply my technical knowledge to
                real-world projects, learn new technologies, and continuously
                improve my problem-solving and development skills. I'm
                passionate about writing clean code and creating meaningful
                digital experiences.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  const isExternal = /^https?:\/\//.test(social.url);

                  return (
                    <a
                      key={index}
                      href={social.url}
                      aria-label={social.name}
                      {...(isExternal
                        ? {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                    >
                      <IconComponent className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;

                return (
                  <div
                    key={index}
                    className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300"
                  >
                    <IconComponent className="w-8 h-8 mb-4 text-black" />

                    <h3 className="font-semibold mb-2">{feature.title}</h3>

                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
