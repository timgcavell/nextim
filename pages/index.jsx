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
            Staff software engineer with 10 years building and operating
            distributed backend systems: event-driven data platforms,
            high-throughput message processing, and control-plane-to-fleet
            state propagation across large device fleets. Depth in
            cryptographic key management, identity and authentication
            infrastructure, software supply-chain security, and deep
            client/OS integration across macOS, Windows, and Linux.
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
          <h3>Technical Skills</h3>
          <p>
            <strong>AI:</strong> Built agent skills for code review enforcement
            and for tracking architecture across parallel projects; use AI
            daily across planning, implementation, review, monitoring, and
            incident response
          </p>
          <p>
            <strong>Languages:</strong> Go, Swift, C#, JavaScript / Node.js
          </p>
          <p>
            <strong>Infrastructure:</strong> PostgreSQL, Kafka, MQTT, AWS
            (SQS, S3, EKS, IoT Core), Datadog, Terraform
          </p>
          <p>
            <strong>Platform expertise:</strong> macOS internals and user
            management, Authorization Plug-ins, PAM stack, Endpoint
            Security, Windows credential providers and password management
          </p>
        </section>

        <section>
          <h3>Education</h3>
          <dl>
            <dt><strong>University of Arkansas</strong></dt>
            <dd>
              B.S.B.A. in Information Systems, minor in Computer Science, magna cum laude, 2012–2016
            </dd>
          </dl>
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
