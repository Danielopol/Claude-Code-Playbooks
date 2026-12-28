import { Metadata } from 'next';
import Link from 'next/link';
import { BlogPostLayout } from '@/components/BlogPostLayout';

const SLUG = 'ai-job-interview-what-to-expect';
const TITLE = 'Your Next Interview May Be With an AI: What 70,000 Real Applications Showed';
const DESCRIPTION =
  'In a hiring experiment with 70,000 applications, people interviewed by an AI got slightly more job offers than people interviewed by a recruiter. Here is why, where AI interviews still go wrong, and how to prepare for one.';

export const metadata: Metadata = {
  title: `${TITLE} | Claude Code Playbooks Blog`,
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://www.claudecodehq.com/blog/${SLUG}`,
    type: 'article',
    publishedTime: '2026-12-28T00:00:00Z',
    images: [{ url: 'https://www.claudecodehq.com/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://www.claudecodehq.com/og-image.jpg'],
  },
};

function PlaybookLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-[#22d3ee] hover:underline font-medium">
      {children}
    </Link>
  );
}

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#22d3ee] hover:underline">
      {children}
    </a>
  );
}

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 my-4">
      <p className="text-sm font-mono text-[#f97316] mb-0">{children}</p>
    </div>
  );
}

/** Link to our own product, tagged so visits can be traced back to this post. */
function resumeSkillsHref(path: string) {
  return `https://resume-skills.com${path}?utm_source=claudecodehq.com&utm_medium=crosspromo&utm_campaign=resume-skills&utm_content=blog:${SLUG}`;
}

const H2 = 'text-2xl font-semibold text-foreground mt-10 mb-4 border-b border-[#30363d] pb-2';
const H3 = 'text-xl font-semibold text-foreground mt-8 mb-3';
const TH = 'text-left p-3 border-b border-[#30363d] text-foreground';
const TD = 'p-3 border-b border-[#30363d] align-top';

export default function AiJobInterviewWhatToExpectPage() {
  return (
    <BlogPostLayout
      title={TITLE}
      description={DESCRIPTION}
      category="guide"
      difficulty="basic"
      readingTime="9 min read"
      createdAt="2026-12-28"
      tags={['ai job interview', 'ai interviewer', 'how to prepare for an ai interview', 'one-way video interview', 'ai voice interview', 'interview preparation', 'job search ai']}
      author="Claude Code Playbooks"
      slug={SLUG}
    >
      <p className="text-lg">
        An AI interviewer probably won&apos;t hurt your chances, and in the best test so far it helped a little. Researchers followed about 70,000 real job applications in which chance decided who did the interview, an AI voice agent or a human recruiter. The AI group got job offers 9.73% of the time and the recruiter group 8.70%.
      </p>
      <p>
        That&apos;s about one extra offer for every 100 applications. People made every hiring decision, and the jobs were entry-level customer service roles, so it isn&apos;t proof that AI interviews are good for everyone. But the study recorded what the AI did differently, and that tells you how to prepare.
      </p>

      <h2 className={H2}>What the Experiments Found</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className={TH}>Study</th>
              <th className={TH}>What was tested</th>
              <th className={TH}>Result</th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            <tr>
              <td className={TD}>
                <Source href="https://arxiv.org/abs/2607.28222">Jabarian and Henkel</Source>, working paper, September 2026 version
              </td>
              <td className={TD}>AI phone interview or human recruiter, for customer service jobs in the Philippines</td>
              <td className={TD}>12% more offers with the AI, and 18% more people still in the job after a month</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://arxiv.org/abs/2507.08029">Aka and colleagues</Source>, working paper, first posted 2025
              </td>
              <td className={TD}>Recruiters choosing finalists with or without a report from an AI interview, for junior tech jobs</td>
              <td className={TD}>46% of finalists chosen with the report passed a final human interview, against 29% without it</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://www.ifo.de/DocDL/cesifo1_wp12573.pdf">Avery and colleagues</Source>, working paper, 2026
              </td>
              <td className={TD}>Recorded one-way interviews, live online interviews or no interview, for tech jobs</td>
              <td className={TD}>One-way interviews cut the share of applicants who continued by about 53%, live ones by 20%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        &quot;12% more&quot; compares the two offer rates, 9.73% and 8.70%. It doesn&apos;t mean your own chances go up by 12 percentage points.
      </p>

      <h2 className={H2}>Three Different Things Get Called an AI Interview</h2>
      <p>
        Check your invitation for which one you&apos;re getting, because the evidence is different for each.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>A conversation with an AI.</strong> A voice agent calls you or meets you online, asks questions and reacts to your answers. The first two studies tested this kind.</li>
        <li><strong>A one-way recording.</strong> You see a question and record your answer with nobody there. The third study tested this kind.</li>
        <li><strong>A normal interview with AI in the background.</strong> A person interviews you while software takes notes or scores the conversation. None of these studies tested it.</li>
      </ul>
      <p>
        They are common. In <Source href="https://www.greenhouse.com/blog/2026-candidate-ai-interview-report">a 2026 Greenhouse survey</Source>, 63% of 1,200 US job seekers said they had already been through an AI interview. Greenhouse sells hiring software, including AI interview tools.
      </p>

      <h2 className={H2}>Why the AI Group Did Better</h2>
      <p>
        The AI and the recruiters worked from the same interview guidelines, but the AI followed them more closely. It covered more of the planned topics, 45% compared with 38%, and came away with more useful facts about each person: about 15 per interview, compared with 10 for the recruiters. The authors think this consistency is a key reason for the difference in offers. An applicant was less likely to lose out because their recruiter skipped a topic.
      </p>
      <p>
        The recruiters themselves hadn&apos;t expected this. When the company asked them to predict the result, only 15% thought applicants interviewed by AI would get more offers.
      </p>
      <p>
        The people hired after an AI interview weren&apos;t measurably worse at the job. The researchers found no significant difference in call times, quality scores or customer satisfaction.
      </p>

      <h2 className={H2}>It Won&apos;t Always Ask You to Say More</h2>
      <p>
        This is the finding to prepare for. When an answer lacked detail, the AI asked a follow-up question 46% of the time, and recruiters did so 53% of the time. When an answer was already good enough, recruiters still asked for more 24% of the time. The AI did so only 8% of the time.
      </p>
      <p>
        So a vague answer has roughly an even chance of going into your file as it is. If your best example only comes out when somebody asks &quot;can you tell me more about that?&quot;, an AI may never ask. Put it in your first answer.
      </p>

      <h2 className={H2}>Where AI Interviews Go Wrong</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>The technology fails.</strong> In the 70,000-application study, 7% of AI interviews were cut off by a technical failure. In another 5%, the applicant said they didn&apos;t want to continue with an AI.</li>
        <li><strong>They feel less natural.</strong> Applicants rated the AI interviews as significantly less natural. Their ratings for stress, comfort and fairness were about the same as for recruiters.</li>
        <li><strong>Many people never finish.</strong> In the Aka study, about 75% of the people invited to a 30 to 40 minute AI interview didn&apos;t complete it. In the Avery study, one-way recordings also put off some of the best-qualified applicants, and women more than men.</li>
        <li><strong>Employers don&apos;t always say it&apos;s an AI, or tell you the result.</strong> In the Greenhouse survey, 70% of US candidates who had been evaluated by AI said this wasn&apos;t clearly disclosed beforehand. Of those who finished an AI interview, 51% said they hadn&apos;t received an outcome.</li>
      </ul>

      <h2 className={H2}>Should You Ask for a Human Instead?</h2>
      <p>
        If you have a reason to, yes. In a third group of the 70,000-application study, people could choose, and 78% of those who chose picked the AI. The authors suggest convenience as one reason, since the AI could call at any time, even right after the invitation. The people who chose a human recruiter scored somewhat higher on the language and reasoning tests, but that shows who made each choice, not which choice works better.
      </p>
      <p>
        Asking for a human makes sense if a speech or hearing condition, a poor connection or a language barrier would get in the way. Ask early. You can say you need an adjustment without sharing medical details. If your only worry is that a machine will treat you worse, this study doesn&apos;t support it for this kind of job.
      </p>
      <p>
        The law may help too. For jobs based in Illinois, <Source href="https://www.ilga.gov/documents/legislation/publicacts/101/101-0260.htm">employers that use AI to analyze recorded video interviews</Source> must tell you beforehand, explain how the AI works and get your consent. They must also delete the video within 30 days if you ask. Rules in other places differ, so check your own.
      </p>

      <h2 className={H2}>How to Prepare for an AI Interview</h2>
      <p>
        None of these studies tested a way of preparing, so this is our reading of them.
      </p>
      <h3 className={H3}>1. Find out what you&apos;re walking into</h3>
      <p>
        Ask the recruiter four things: is it a conversation or a recording, how long is it, what is being assessed, and does a person review it before a decision? In the main study, the AI said at the start that it was an AI and that a human recruiter would decide. That&apos;s a reasonable standard to expect.
      </p>
      <h3 className={H3}>2. Prepare one example for each requirement</h3>
      <p>
        A structured interviewer goes through its topics one by one. Read the job ad the same way. For each requirement, have one real example ready, with what you did and what came of it.
      </p>
      <div className="bg-[#161b22] border border-[#a855f7]/40 rounded-lg p-5 my-6">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">From the team behind this site</p>
        <p className="text-sm text-muted-foreground mb-0">
          Our other site, Resume Skills, has a{' '}
          <a href={resumeSkillsHref('/job-check')} target="_blank" rel="noopener" className="text-[#22d3ee] hover:underline font-medium">
            job check
          </a>{' '}
          that gives you this list. Upload your CV and paste the ad, and it matches each requirement to the line in your CV that proves it, or marks it missing. The missing ones are where you need an answer ready. The first check is free and needs no account. It doesn&apos;t run practice interviews.
        </p>
      </div>
      <h3 className={H3}>3. Practice complete first answers, out loud</h3>
      <p>
        Practice with an interviewer that behaves like the one in the study. If your AI app has a voice mode, use it, because saying an answer is harder than typing one.
      </p>
      <Prompt>
        Act as an AI interviewer for the job below. Ask one question at a time and cover every main requirement in the ad. Don&apos;t help me, and only ask a follow-up if my answer is vague. At the end, list each answer that lacked a specific example, a result or a clear link to the question, and ask me for the missing fact. Don&apos;t invent anything for me. [paste the job ad and your resume]
      </Prompt>
      <p>
        The <PlaybookLink href="/playbooks/interview-mastery-system">Interview Mastery System</PlaybookLink> predicts likely questions from the ad and your resume, and the <PlaybookLink href="/playbooks/interview-prep">Interview Prep System</PlaybookLink> adds company research and mock interviews.
      </p>
      <h3 className={H3}>4. Be yourself, not what you think a machine wants</h3>
      <p>
        In <Source href="https://www.pnas.org/doi/10.1073/pnas.2425439122">a set of studies with more than 13,000 people</Source>, published in <em>PNAS</em> in 2025, people who thought an AI was assessing them presented themselves as more analytical and less intuitive. They did it because they believed that AI values analysis more. The authors warn that this belief may be wrong. If the job needs patience or tact, show them.
      </p>
      <p>
        You don&apos;t need to sound polished either. When recruiters in the main study did the interviewing, filler words such as &quot;um&quot; had no significant link with who got an offer. Longer exchanges and a richer vocabulary did.
      </p>
      <h3 className={H3}>5. Take the test that comes after it seriously</h3>
      <p>
        In the main study, applicants also took a language and reasoning test. When the AI had done the interview, recruiters relied less on the interview score and more on the language test. If your process includes a test, a good conversation may not make up for a rushed one.
      </p>
      <h3 className={H3}>6. Only claim what you can explain</h3>
      <p>
        In the Aka study, about 21% of the people who finished the AI interview had listed a required technical skill that the AI then found no sign of. Go through your resume before the interview and remove anything you can&apos;t talk about for two minutes.
      </p>
      <h3 className={H3}>7. Have a plan for when it breaks</h3>
      <p>
        Use a quiet room, a charged phone and the best connection you have. If the call drops or the AI misunderstands you, write to the recruiter the same day, say what happened and ask to redo it. Keep the invitation, and note the date and time.
      </p>

      <h2 className={H2}>What These Studies Can&apos;t Tell You</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>All three are working papers, so they haven&apos;t been through full peer review.</li>
        <li>The main study covers entry-level call center jobs at one recruitment firm in the Philippines. The authors say that qualities such as leadership potential or creativity may be harder for an AI to screen.</li>
        <li>People made the hiring decisions in the main study. It says nothing about employers that let the AI reject people by itself.</li>
        <li>Some of the authors have ties to the industry. One author of the main study took an unpaid role at the recruitment firm after the data was collected, and two authors of the Aka study are affiliated with micro1, the company that built the AI interviewer they tested.</li>
        <li>You may see claims that AI interviews halve gender discrimination. They come from coverage of an earlier version of the main study. We didn&apos;t find that result in the September 2026 version, so we left it out.</li>
      </ul>

      <h2 className={H2}>The Short Answer</h2>
      <p>
        If an AI is going to interview you, there&apos;s no need to panic or to walk away. Find out what kind of interview it is, prepare a real example for each requirement, and give the full answer the first time. If you&apos;re still at the application stage, read our posts on <PlaybookLink href="/blog/do-ai-cover-letters-work-research">whether AI cover letters work</PlaybookLink> and <PlaybookLink href="/blog/can-recruiters-tell-you-used-ai">whether recruiters can tell you used AI</PlaybookLink>.
      </p>
      <p className="text-sm text-muted-foreground">
        Sources: we read the three working papers and the PNAS article directly. The offer and retention figures for the main study count every application assigned to an interviewer, including people who never finished the interview. The Greenhouse figures are for US respondents and come from a company that sells hiring software. All pages were checked on 28 December 2026. Resume Skills is our own product.
      </p>
    </BlogPostLayout>
  );
}
