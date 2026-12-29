import ProfileCard from "@/components/ui/ProfileCard";

// Placeholder until real resume URLs are available.
const RESUME_HREF = "about:blank";

const members = [
  { name: "Ananya Singh", role: "Chair", photo: "/imgs/about/hire/ananya-singh.webp" },
  { name: "Angela Lim", role: "Competition", photo: "/imgs/about/hire/angela-lim.webp" },
  { name: "Jessie Lin", role: "Operations", photo: "/imgs/about/hire/jessie-lin.webp" },
  { name: "Marjorie Capitle", role: "Finance", photo: "/imgs/about/hire/marjorie-capitle.webp" },
  { name: "Evelyn Yu", role: "Marketing", photo: "/imgs/about/hire/evelyn-yu.webp" },
  { name: "Request more", role: "All resumes", photo: "/imgs/about/hire/request-more.webp" },
];

export default function HireOurTeam() {
  return (
    <ul className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-[4.5rem] lg:grid-cols-3">
      {members.map(({ name, role, photo }) => (
        <li key={name}>
          <ProfileCard className="h-full" name={name} photoSrc={photo} resumeHref={RESUME_HREF} role={role} />
        </li>
      ))}
    </ul>
  );
}
