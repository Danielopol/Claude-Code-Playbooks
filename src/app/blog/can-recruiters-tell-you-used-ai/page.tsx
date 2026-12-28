import { Metadata } from 'next';
import Link from 'next/link';
import { BlogPostLayout } from '@/components/BlogPostLayout';

const SLUG = 'can-recruiters-tell-you-used-ai';
const TITLE = 'Can Recruiters Tell You Used AI? What the Tests Found';
const DESCRIPTION =
  'Most hiring managers say they can spot an AI-written resume. When researchers tested recruiters, they did no better than guessing. Here is who can tell, what gives AI writing away, and what to do about it.';

export const metadata: Metadata = {
  title: `${TITLE} | Claude Code Playbooks Blog`,
  description: DESCRIPTION,
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://www.claudecodehq.com/blog/${SLUG}`,
    type: 'article',
    publishedTime: '2026-12-26T00:00:00Z',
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

export default function CanRecruitersTellYouUsedAiPage() {
  return (
    <BlogPostLayout
      title={TITLE}
      description={DESCRIPTION}
      category="guide"
      difficulty="basic"
      readingTime="9 min read"
      createdAt="2026-12-26"
      tags={['can recruiters tell you used ai', 'ai resume detection', 'chatgpt resume', 'ai cover letter', 'do employers check for ai', 'ai job application', 'job search ai']}
      author="Claude Code Playbooks"
      slug={SLUG}
    >
      <p className="text-lg">
        Usually not. In a survey of 1,000 US hiring managers, 80% said they can often tell when a resume was written by AI. But when researchers showed recruiters a mix of cover letters and asked which ones ChatGPT had helped with, they were right 49% of the time. Guessing would have done as well.
      </p>
      <p>
        That doesn&apos;t mean you&apos;re safe. Recruiters who can&apos;t tell still form a suspicion, and a suspicion can cost you even when it&apos;s wrong. So the useful question is what makes an application <em>look</em> AI-written, and that part you can control.
      </p>

      <h2 className={H2}>What the Tests Found</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th className={TH}>Test</th>
              <th className={TH}>Who judged what</th>
              <th className={TH}>Result</th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            <tr>
              <td className={TD}>
                <Source href="https://doi.org/10.1086/744669">Abbas Nejad and colleagues</Source>, <em>Journal of Labor Economics</em>, 2026 (accepted, peer-reviewed)
              </td>
              <td className={TD}>A group drawn from 401 HR recruiters, reading cover letters written with and without ChatGPT</td>
              <td className={TD}>49% correct, no better than guessing</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://arxiv.org/abs/2611.06660">Joos and colleagues</Source>, preprint, November 2026
              </td>
              <td className={TD}>214 online participants, reading LinkedIn posts, some refined by Claude Sonnet 4.6 or a small Google model</td>
              <td className={TD}>49% correct, or 57% once &quot;don&apos;t know&quot; answers are left out</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://topresume.com/career-advice/ai-in-hiring-survey">TopResume</Source>, company survey, 2025
              </td>
              <td className={TD}>600 US hiring managers, looking for AI writing among four resumes</td>
              <td className={TD}>33.5% got it right</td>
            </tr>
            <tr>
              <td className={TD}>
                <Source href="https://arxiv.org/abs/2501.15654">Russell, Karpinska and Iyyer</Source>, 2025
              </td>
              <td className={TD}>Five people who use AI for writing all the time, reading 300 articles</td>
              <td className={TD}>Their majority vote was wrong on only 1 of 300</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        You may have seen the TopResume number as a headline saying a third of hiring managers can spot an AI resume in 20 seconds. Read it the other way around: two thirds got it wrong. If one of the four resumes was AI-written, picking at random would score 25%. The report doesn&apos;t say how many were.
      </p>

      <h2 className={H2}>Being Sure Doesn&apos;t Mean Being Right</h2>
      <p>
        The 80% figure comes from <Source href="https://resumegenius.com/blog/job-hunting/hiring-insights-report">a 2026 Resume Genius survey</Source>. It measures how confident hiring managers feel, and nobody checked their answers.
      </p>
      <p>
        The cover letter study did check. Recruiters who were more confident in their ability to spot ChatGPT were no more accurate than the rest. Younger recruiters felt surer of themselves than older ones, and they weren&apos;t measurably better at it either.
      </p>

      <h2 className={H2}>Some People Really Can Tell</h2>
      <p>
        The last row of the table is the important exception. Russell and colleagues compared people who rarely or never use AI for writing with people who use it constantly. The first group was close to random. The second group was very accurate, even when the AI text had been paraphrased or rewritten to sound more human. They weren&apos;t perfect individually: one of the five missed most of the articles written by the newest model.
      </p>
      <p>
        They were reading full-length articles, not resumes, and nobody has run the same test on recruiters as far as we could find. But hiring teams use AI for writing too: in <Source href="https://resumegenius.com/blog/job-hunting/ai-impact-on-hiring-2026">another 2026 Resume Genius survey</Source>, 46% said they use it to write job descriptions. Some of them have probably developed the same eye, and you won&apos;t know which ones.
      </p>

      <h2 className={H2}>What Gives AI Writing Away, and What Doesn&apos;t</h2>
      <p>
        The skilled readers mostly noticed three things: words that AI overuses (<em>vibrant</em>, <em>crucial</em> and <em>testament</em> are the paper&apos;s examples), sentences and structures that follow a formula, and conclusions that are upbeat but vague.
      </p>
      <p>
        Everyone else tends to look at the wrong things. In{' '}
        <Source href="https://doi.org/10.1073/pnas.2208839120">six experiments with 4,600 people</Source>, published in <em>PNAS</em> in 2023, participants took grammar mistakes, long words and unusual phrases as signs of AI. In that sample, text with grammar mistakes was <em>less</em> likely to be AI-written, and most of the text with long words or unusual phrases came from humans. Repetition was a real sign.
      </p>
      <p>
        Two popular tricks don&apos;t hold up well:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Adding a typo on purpose.</strong> Some readers take mistakes as a sign of AI, and a mistake in a resume is a problem whoever made it.</li>
        <li><strong>Telling the AI not to sound like AI.</strong> In the LinkedIn study, posts written with that instruction were spotted 45% of the time. Posts from a plain &quot;refine this post&quot; were spotted 39% of the time. That test used only six original posts, so treat it as a hint, but the instruction clearly wasn&apos;t a fix.</li>
      </ul>

      <h2 className={H2}>A Wrong Guess Can Still Cost You</h2>
      <p>
        In <Source href="https://arxiv.org/abs/2410.00906">three experiments from Cornell and the University of Pennsylvania</Source>, people rated freelancers on a writing sample. Every sample was written by a person, although the researchers had edited half of them by hand to sound more like AI. Readers still judged 35% to 42% of them to be AI-generated.
      </p>
      <p>
        The more someone suspected AI, the less they wanted to hire the writer. Willingness to hire fell from about 80 out of 100 when they were sure a person wrote it to about 40 when they were sure AI did. The raters were members of the public who had been told the freelancers might have used AI, and people may also be quicker to suspect writing they already dislike. Even so, it shows how little being innocent helps.
      </p>
      <p>
        Employers report the same problem. In <Source href="https://www.greenhouse.com/blog/conversational-ai-candidate-pipeline">a 2026 Greenhouse survey</Source>, 34% said they often screen out legitimate candidates because an application looked fake or AI-generated. Greenhouse sells hiring software that promises to fix this, so it has a reason to highlight the number.
      </p>

      <h2 className={H2}>What Happens When They Know for Certain</h2>
      <p>
        Less than you might fear. In the cover letter study, one group of recruiters was told exactly which letters had been written with ChatGPT. Those letters weren&apos;t marked down. Instead, the letters written without AI got better interview odds than they did from recruiters who hadn&apos;t been told. As we covered in{' '}
        <PlaybookLink href="/blog/do-ai-cover-letters-work-research">our look at whether AI cover letters work</PlaybookLink>, the strongest human-written letters gained the most.
      </p>
      <p>
        A minority is stricter. In the TopResume survey, about one in five hiring managers said they would reject an application that appears to be fully AI-generated, while 52% were fine with AI for proofreading or drafting support. How you use AI seems to matter more to them than whether you use it.
      </p>

      <h2 className={H2}>Does the Software Check for AI?</h2>
      <p>
        Probably not automatically. Enhancv, a resume builder, <Source href="https://enhancv.com/blog/ats-detect-ai-resume/">went through the public documentation of ten major applicant tracking systems</Source> in May 2026, including Workday, Greenhouse and Oracle, and found no feature that flags AI-written resumes. That&apos;s one company&apos;s review of what vendors publish, and an employer can always paste your text into a separate detector.
      </p>
      <p>
        If one does, the result depends on the tool. <Source href="https://doi.org/10.1016/j.patter.2023.100779">A 2023 Stanford study</Source> found that seven detectors wrongly flagged 61% of essays by non-native English writers, on average, while they were almost always right about essays by American eighth graders. Some newer detectors do much better. In Russell&apos;s test the best one caught at least 98% of AI articles with few false alarms, while others missed most of them.
      </p>

      <h2 className={H2}>How to Use AI Without Looking Like It Wrote You</h2>
      <p>
        None of these studies tests a recipe, so this is our reading of them.
      </p>
      <h3 className={H3}>1. Look for the employer&apos;s own rules</h3>
      <p>
        Some large companies publish them. <Source href="https://careers.mastercard.com/us/en/ai-guidelines">Mastercard</Source> accepts AI help with wording a resume, as long as the content is accurate. <Source href="https://www.americanexpress.com/en-us/careers/ai-guidelines/">American Express</Source> lets you improve your own cover letter draft with AI but not have AI write the whole thing. Both say that misrepresenting yourself can get you disqualified. If an application asks whether you used AI, tell the truth.
      </p>
      <h3 className={H3}>2. Give the AI your facts first</h3>
      <p>
        AI writes vague, inflated sentences when it has nothing specific to work with. Before you ask for a draft, collect the projects, numbers and results that match the job.
      </p>
      <div className="bg-[#161b22] border border-[#a855f7]/40 rounded-lg p-5 my-6">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground mb-2">From the team behind this site</p>
        <p className="text-sm text-muted-foreground mb-0">
          Our other site, Resume Skills, has a{' '}
          <a href={resumeSkillsHref('/job-check')} target="_blank" rel="noopener" className="text-[#22d3ee] hover:underline font-medium">
            job check
          </a>{' '}
          that helps with this step. Upload your CV and paste the ad, and it matches each requirement to the line in your CV that proves it, or marks it missing. You also see the gaps an interviewer is likely to ask about. The first check is free and needs no account. There is also a free{' '}
          <a href={resumeSkillsHref('/ats-resume-checker')} target="_blank" rel="noopener" className="text-[#22d3ee] hover:underline font-medium">
            ATS resume checker
          </a>{' '}
          that shows the text hiring software can read from your file. Neither one tells you whether your writing looks like AI.
        </p>
      </div>
      <h3 className={H3}>3. Edit out the real giveaways</h3>
      <p>
        Ask the AI to find the problems, then fix them yourself. If it rewrites the text for you, you can end up with a new set of the same habits.
      </p>
      <Prompt>
        Read my resume and cover letter as a recruiter who uses AI every day. Quote every phrase that sounds like AI: overused words, formulaic sentences, vague claims and upbeat endings that say nothing. For each one, ask me for the fact that should replace it. Don&apos;t rewrite anything and don&apos;t invent facts. [paste both]
      </Prompt>
      <p>
        The <PlaybookLink href="/playbooks/no-ai-slop">No AI Slop</PlaybookLink> playbook does this kind of edit while protecting your own voice, and the{' '}
        <PlaybookLink href="/playbooks/humanizer">Humanizer</PlaybookLink> lists 29 patterns to look for. Use them to make the writing better. They can&apos;t guarantee that nobody will suspect AI.
      </p>
      <h3 className={H3}>4. Make sure you can defend every line</h3>
      <p>
        A recruiter who suspects AI can simply ask you about it in the interview. A line you can explain in detail holds up, whoever typed it. A line you can&apos;t explain can hurt you, even if you wrote it yourself.
      </p>
      <Prompt>
        Here is the resume I&apos;m about to send. Act as a skeptical interviewer. Pick the five claims you would doubt most and ask me about them one at a time. After each answer, tell me whether it would convince you, and whether I should reword or remove the line. [paste your resume]
      </Prompt>
      <p>
        For more practice, the <PlaybookLink href="/playbooks/interview-prep">Interview Prep System</PlaybookLink> builds mock questions and stories from your own experience. If the interviewer turns out to be a machine, read <PlaybookLink href="/blog/ai-job-interview-what-to-expect">what to expect from an AI interview</PlaybookLink>.
      </p>

      <h2 className={H2}>What These Studies Can&apos;t Tell You</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>The recruiter test used only 12 cover letters, all by students, half of them written with the free version of ChatGPT from spring 2024. Recruiters may have improved since then, and so have the models.</li>
        <li>We found no independent test of recruiters judging full resumes. The only resume test here comes from TopResume, which sells resume writing.</li>
        <li>Several of the tests used articles, LinkedIn posts or online profiles. A one-page resume gives a reader less text to judge.</li>
        <li>The people in these tests knew they were being asked about AI, or were told it might be involved. A recruiter skimming 200 applications may not think about it at all.</li>
      </ul>

      <h2 className={H2}>The Short Answer</h2>
      <p>
        Most recruiters can&apos;t reliably tell that you used AI, but some can, and many will guess. You can&apos;t control the guess. You can remove the vague, formulaic lines that trigger it and make sure that everything left is true, specific and yours to explain. To choose a tool for the job, see{' '}
        <PlaybookLink href="/blog/claude-skills-resume-cv">our guide to Claude skills for resumes and CVs</PlaybookLink>.
      </p>
      <p className="text-sm text-muted-foreground">
        Sources: figures for the cover letter study are from its{' '}
        <Source href="https://research.tilburguniversity.edu/en/publications/a808b376-b6ae-4b5f-8a35-57fe320619eb">March 2025 discussion paper</Source>{' '}
        and the <Source href="https://www.tilburguniversity.edu/current/press-releases/ai-improves-cover-letters-worsens-matching-labor-market">university&apos;s summary</Source>, because we couldn&apos;t access the final journal text. For the PNAS, Stanford and Cornell studies we read the versions on arXiv. The TopResume, Resume Genius, Greenhouse and Enhancv figures come from companies that sell to job seekers or employers. All pages were checked on 26 December 2026. Resume Skills is our own product.
      </p>
    </BlogPostLayout>
  );
}
