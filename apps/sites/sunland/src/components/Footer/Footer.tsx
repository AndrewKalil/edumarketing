
import { ATHLETICS_FALLBACK_LABEL } from "~constants";
import { FACEBOOK_LINK_LABEL, MERCH_STORE_LINK } from "~constants/copy/shell";
import { useNow } from "~hooks";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { Wordmark } from "../Wordmark";
import { CONTACT_LINKS, getParentLinks, getSchoolLinks } from "./Footer.constants";
import styles from "./Footer.module.scss";
import { getContactLines } from "./Footer.utils";
import { FooterColumn } from "./FooterColumn";

export const Footer = () => {
  const school = useSchool();
  const now = useNow();
  const { name, motto, athleticsName, facebookUrl, hasBookLists } = school;
  const contactLines = getContactLines(school);

  return (
    <footer className={styles.footer}>
      <div className={ui.wrap}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Wordmark isInverted />
            {contactLines.length > 0 && (
              <address className={styles.address}>
                {contactLines.map((line) => (
                  <span className={styles.line} key={line.id}>
                    {line.href ? <a href={line.href}>{line.text}</a> : line.text}
                  </span>
                ))}
              </address>
            )}
          </div>
          <FooterColumn links={getSchoolLinks(athleticsName ?? ATHLETICS_FALLBACK_LABEL)} title="School" />
          <FooterColumn links={getParentLinks(hasBookLists)} title="Parents">
            <li>
              <a href={MERCH_STORE_LINK.url} rel="noreferrer" target="_blank">
                {MERCH_STORE_LINK.label}
              </a>
            </li>
          </FooterColumn>
          <FooterColumn links={CONTACT_LINKS} title="Contact">
            {facebookUrl && (
              <li>
                <a href={facebookUrl} rel="noreferrer" target="_blank">
                  {FACEBOOK_LINK_LABEL}
                </a>
              </li>
            )}
          </FooterColumn>
        </div>
        <div className={styles.base}>
          <span>
            © {now.getFullYear()} {name}
          </span>
          {motto && <span>{motto}</span>}
        </div>
      </div>
    </footer>
  );
};
