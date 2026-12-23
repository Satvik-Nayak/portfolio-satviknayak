import Image from "next/image";
import { publicAsset } from "@/lib/hosting";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="pf-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="" title="About me" />
        <div className="pf-about-grid">
          <div className="space-y-4 leading-relaxed pf-muted">
            {siteConfig.about.paragraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
          </div>
          <aside className="pf-profile-facts">
            <div><h3>Education</h3><p>B.E. Computer Science and Engineering, {siteConfig.graduationYear}</p></div>
            <div><h3>Roles I’m applying for</h3><p>{siteConfig.targetRoles.join(" · ")}</p></div>
            <div><h3>Preferred locations</h3><p>{siteConfig.preferredJobLocations.join(" / ")}</p></div>
          </aside>
        </div>
        {siteConfig.galleryPaths.length > 0 && (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(siteConfig.galleryPaths as readonly string[]).map((path, idx) => (
              <a href={publicAsset(path)} key={path + idx} target="_blank" rel="noopener noreferrer" className="relative aspect-[4/3] overflow-hidden">
                <Image src={publicAsset(path)} alt={`Portfolio gallery photo ${idx + 1}`} fill className="object-cover" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
