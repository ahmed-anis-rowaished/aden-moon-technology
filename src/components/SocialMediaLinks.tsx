import { socialLinks } from "./SocialLinks";

interface SocialMediaLinksProps {
  className?: string;
  iconClassName?: string;
}

const SocialMediaLinks = ({ className = "", iconClassName = "h-5 w-5" }: SocialMediaLinksProps) => {
  return (
    <div className={`flex gap-4 ${className}`}>
      {socialLinks.map((social, index) => (
        <a
          key={index}
          href={social.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/80 hover:text-white transition-colors"
          aria-label={social.name}
        >
          <social.icon className={iconClassName} />
        </a>
      ))}
    </div>
  );
};

export default SocialMediaLinks;
