import logo from "../assets/Group 40071.svg";
import { Link } from "react-router";

const socialLinks = [
  {
    name: "Twitter",
    url: "https://twitter.com",
    icon: (
      <path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.932 4.932 0 0 0 2.163-2.723 9.99 9.99 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.384 4.482A13.944 13.944 0 0 1 1.64 3.162a4.916 4.916 0 0 0 1.523 6.557 4.903 4.903 0 0 1-2.229-.616v.062a4.918 4.918 0 0 0 3.946 4.817 4.935 4.935 0 0 1-2.224.084 4.923 4.923 0 0 0 4.59 3.416A9.87 9.87 0 0 1 0 19.54a13.91 13.91 0 0 0 7.548 2.212c9.057 0 14.01-7.503 14.01-14.01l-.014-.637a10.012 10.012 0 0 0 2.46-2.535Z" />
    ),
  },
  {
    name: "Facebook",
    url: "https://facebook.com",
    icon: (
      <path d="M13.5 22v-8.2h2.76l.414-3.2H13.5V8.56c0-.927.258-1.56 1.59-1.56h1.698V4.14A22.75 22.75 0 0 0 14.316 4C11.86 4 10.18 5.5 10.18 8.26v2.34H7.41v3.2h2.77V22h3.32Z" />
    ),
  },
  {
    name: "Instagram",
    url: "https://instagram.com",
    icon: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="18" cy="6" r="1" />
      </>
    ),
  },
  {
    name: "GitHub",
    url: "https://github.com",
    icon: (
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.555.103.758-.24.758-.532v-2.08c-3.087.67-3.738-1.31-3.738-1.31-.505-1.283-1.233-1.625-1.233-1.625-1.008-.69.076-.676.076-.676 1.114.078 1.7 1.144 1.7 1.144.99 1.696 2.598 1.205 3.23.921.1-.716.388-1.205.705-1.482-2.465-.28-5.058-1.233-5.058-5.49 0-1.212.433-2.202 1.144-2.978-.115-.28-.496-1.41.108-2.94 0 0 .933-.298 3.057 1.138a10.63 10.63 0 0 1 5.563 0c2.123-1.436 3.054-1.138 3.054-1.138.606 1.53.225 2.66.11 2.94.713.776 1.142 1.766 1.142 2.978 0 4.268-2.597 5.207-5.07 5.48.4.345.756 1.02.756 2.057v3.06c0 .295.2.64.763.53A11.1 11.1 0 0 0 12 .9Z" />
    ),
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f3f3f3] px-5 pt-16 pb-14 text-center text-[#131318] sm:pt-[88px] sm:pb-[78px]">
      <div className="mx-auto max-w-[690px]">
        <Link
          to="/"
          aria-label="Hero Travel home"
          className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5400]"
        >
          <img
            src={logo}
            alt="Hero Travel"
            className="w-[190px] sm:w-[205px]"
          />
        </Link>

        <p className="mx-auto mt-3 max-w-[600px] text-[13px] leading-5 text-[#5a5a5d]">
          Lorem ipsum dolor sit amet consectetur. Nulla sit viverra morbi vitae
          blandit orci potenti vulputate. Leo erat maecenas vitae elementum
          ultricies nullam.
        </p>

        <ul className="mt-5 flex items-center justify-center gap-4">
          {socialLinks.map(({ name, url, icon }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit Hero Travel on ${name}`}
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#131318] transition-colors hover:text-[#FF5400] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5400]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-[#d9d9d9] pt-8">
          <p className="text-[13px] leading-5 text-[#424247]">
            {currentYear}, All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
