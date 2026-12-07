import { PageHead, Section } from "~components";
import { CONTACT_COPY } from "~constants/copy/contact";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { ContactDetails } from "./ContactDetails";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";

export const ContactPage = () => {
  const { address, phone, email, officeHours, facebookUrl, mapEmbedUrl, contactTopics } = useSchool();

  return (
    <>
      <PageHead current={CONTACT_COPY.title} lede={CONTACT_COPY.lede} title={CONTACT_COPY.title} />
      <Section>
        <div className={ui.split57}>
          <div>
            <ContactDetails address={address} email={email} facebookUrl={facebookUrl} officeHours={officeHours} phone={phone} />
            <MapEmbed address={address} mapEmbedUrl={mapEmbedUrl} />
          </div>
          <ContactForm phone={phone} topics={contactTopics ?? []} />
        </div>
      </Section>
    </>
  );
};
