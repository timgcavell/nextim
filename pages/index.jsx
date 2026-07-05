import Head from "next/head";
import { SITE_NAME } from "../lib/constants";

export const config = {
  unstable_runtimeJS: false,
};

export default function Index() {
  return (
    <>
      <Head>
        <title>{SITE_NAME}</title>
      </Head>
      <main>
        <header>
          <h1>Tim Cavell</h1>
          <h2>Staff Software Engineer · Austin, TX</h2>
          <p>
            I'm a software engineer working mostly in Go, focused on identity
            and authentication systems: distributed services, event-driven
            data platforms, and the infrastructure behind secure auth. I also
            have deep experience with client and OS-level integrations on
            macOS and Windows.
          </p>
        </header>

        <section>
          <h3>Experience</h3>
          <dl>
            <dt><strong>JumpCloud</strong></dt>
            <dd>Staff Software Engineer, 2025–Present</dd>
            <dd>Senior Software Engineer, 2022–2025</dd>
            <dd>Software Engineer, 2021–2022</dd>
            <dt><strong>General Motors</strong></dt>
            <dd>Software Engineer, 2016–2021</dd>
          </dl>
        </section>

        <section>
          <h3>Tech</h3>
          <p>
            <strong>Languages:</strong> Go, Swift, C#, JavaScript / Node.js
          </p>
          <p>
            <strong>Infrastructure:</strong> PostgreSQL, Kafka, MQTT, AWS
            (SQS, S3, EKS, IoT Core), Datadog, Terraform
          </p>
          <p>
            <strong>Platform internals:</strong> macOS internals and user management,
            Authorization Plug-ins, PAM, Endpoint Security, Windows
            credential providers, passwordless auth, code signing
          </p>
        </section>

        <section>
          <h3>Contact</h3>
          <address>
            <span className="email">tim [at] timgcavell.com</span>
            <br />
            <a href="https://github.com/timgcavell">GitHub</a> ·{" "}
            <a rel="me" href="https://hachyderm.io/@timcavell">Mastodon</a> ·{" "}
            <a href="https://linkedin.com/in/timcavell">LinkedIn</a>
          </address>
        </section>
      </main>
    </>
  );
}
