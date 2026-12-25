import { ContactLink } from "./contact";
import { MailIcon } from "./icons";
import { ProjectList } from "./project-list";
import { Footer, Top } from "./site";
import { Section } from "./ui";

export default function Home() {
  return (
    <>
      <Top
        title="Building is my love language."
        actions={
          <ContactLink className="button" icon={<MailIcon className="icon" />}>
            Email me
          </ContactLink>
        }
      >
        <p>
          I'm Faizi, a software engineer, husband, and dad of two boys. My day job is building AI tools for banking and
          finance. Outside of work I build things to make my life and the lives of the people I care about a little
          better.
        </p>
        <p>
          Every app I make is my way of saying <i>I have this problem too and I made you something</i>.
        </p>
      </Top>

      <main className="width">
        <Section title="Projects">
          <ProjectList />
        </Section>
      </main>

      <Footer />
    </>
  );
}
