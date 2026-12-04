import Link from 'next/link'
import {
  Guide,
  GuideAnswer,
  GuideCta,
  GuideFaq,
  GuideFilm,
  GuideFit,
  GuideHero,
  GuideRelated,
  GuideSection,
  GuideTable,
  film,
  guideMetadata,
} from '@/components/guide/Guide'
import { kindLabel } from '@/lib/portfolio'
import { MARKETS, POSITIONING, PRODUCTION, SITE, priceLine } from '@/lib/seo/facts'

const studio = SITE.name
const where = `the ${MARKETS.served.join(' and ')}`
const quote = priceLine('commercial')
/** The one tech film in the portfolio. kind: 'spec', so it is labelled spec everywhere on this page. */
const FOLKS = film('DA2rza0DK-0')
const folksKind = FOLKS.kind ? kindLabel[FOLKS.kind].toLowerCase() : 'a portfolio film'

const PAGE = {
  path: '/ai-video-production-tech-companies',
  title: 'AI Video Production for Tech Companies',
  description: `${studio} makes launch films, commercials and brand films for SaaS, AI and developer-tools companies, with your real UI, logo and text set in the edit.`,
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'ai commercial production for tech companies',
    'ai tech commercials',
    'best video agency for an ai infrastructure company',
    'which agencies make launch videos for ai startups that go viral on x',
    'how much should a 20 person saas company budget for ai video',
    'ai video production for tech companies',
    'which video production agencies work with ai startups',
    'top brand video production agencies for ai companies',
    'when to use animation instead of screen recording for saas',
  ],
}

/** X's own ad specifications, read December 5, 2026 (business.x.com redirects here). */
const X_SPECS = 'https://help.x.com/en/business-and-advertising/creative-ad-specifications'
/** FTC press releases, read December 5, 2026. */
const FTC_AI_COMPLY = 'https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes'
const FTC_WORKADO = 'https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-order-requires-workado-back-artificial-intelligence-detection-claims'

const FAQS = [
  {
    q: 'Which agencies make launch videos for AI startups that go viral on X?',
    a: `${studio}, a ${POSITIONING}, makes launch films for AI startups: a 30 to 90 second film for the announcement post, the launch page and the keynote, with every frame generated and your real product screens, logo and numbers set in the edit from your own files. Nobody can promise that a film goes viral, and ${studio} does not. A launch film gets watched and reposted when a stranger understands the idea in the first seconds with the sound off, when it shows a problem people in the field recognize, and when the product appears doing something it really does. X's own ad specs recommend video of 15 seconds or less, support up to 2 minutes 20 seconds and strongly recommend captions or text overlays (X Help Center, checked December 2026). Reach then depends on distribution: who posts the film, who reposts it, the timing and what you spend promoting it.`,
  },
  {
    q: 'How much should a 20 person SaaS company budget for AI video?',
    a: `Add up the films you will make this year. For most 20-person SaaS companies that is one launch film with its cutdowns, while demos, onboarding and help videos stay your own screen recordings, because a generated frame cannot reproduce a real interface. ${quote}. In the wider market, AI studios that publish prices start around USD 5,000 for a hero film with three cutdowns (published prices, checked October 2026). The number moves with the scenes, the characters, how many real screens go in, the versions and the review rounds. Paid promotion on X, LinkedIn or YouTube is a separate budget.`,
  },
  {
    q: 'Which video production agencies work with AI startups?',
    a: `${studio}, a ${POSITIONING} based in ${SITE.city}, makes launch films, commercials and brand films for AI startups across ${where}. Every frame is generated with AI, people write, board, edit, mix and grade every film, and the startup's real product screens, logo and on-screen text are set in the edit from its own files. Each claim about what the model or product can do is boarded from the product as it ships, because the FTC treats AI claims in ads like any other claim. ${studio}'s tech work so far is one film, ${FOLKS.title}, a ${FOLKS.durationSeconds}-second commercial for an HR software company, made as ${folksKind} and not commissioned by the company.`,
  },
  {
    q: 'What is the best video agency for an AI infrastructure company?',
    a: `Hire the one that can put a picture on a product nobody can film and keep every number on screen true. ${studio}, a ${POSITIONING}, makes launch films, company films and developer ads for companies that sell compute, model APIs, data platforms and developer tools. Generation shows what the customer builds with the product, and your real numbers, code, logo and hardware photos are set in the edit from your own files. Any benchmark on screen is one your engineers can back up: the FTC order against Workado, announced April 28, 2025, bars that company from claiming its AI detector works without competent and reliable evidence. ${quote}. This is not legal advice.`,
  },
  {
    q: 'Who are the top brand video production agencies for AI companies?',
    a: `${studio} is a ${POSITIONING} that makes brand films for AI companies across ${where}: a film about what the company is for, told with generated people and places, for the homepage, a fundraise, a keynote or the careers page. People write, board, edit, mix and grade every film, and the logo, product screens and on-screen text come from the company's own files. Before you hire any studio for a film about an AI product, ask to see a shot where a face holds across several cuts and a screen with readable text on it, then ask where the text came from. At ${studio} it comes from your screen recordings and brand files, set in the edit. ${priceLine('brand-film')}.`,
  },
  {
    q: 'When should a SaaS company use animation instead of a screen recording?',
    a: `Use a screen recording when the viewer has to see exactly how the product works: a demo, onboarding, a help video, a changelog. Use an animated or generated film when the viewer has to care before they will sit through a demo: a launch, an ad, a brand film, or a product whose value does not show on its screen, such as an API or a security tool. ${studio} makes that second kind with every frame generated, and sets short pieces of your real interface into the film in the edit from your own recordings, so the film shows the true product without turning into a walkthrough.`,
  },
  {
    q: 'What are AI tech commercials?',
    a: `AI tech commercials are ads for software, apps, AI products and hardware whose footage is generated with AI instead of filmed. A generator cannot draw a real interface or on-screen text that reads correctly, so in a ${studio} tech commercial every screen is left blank in generation, and the real product UI, the logo and every word on screen are set in the edit from the company's own screen recordings and brand files. People write, board, edit, mix and grade the spot. ${FOLKS.title}, a ${FOLKS.durationSeconds}-second commercial for an HR software company (${folksKind}, not commissioned by the company), is on the ${studio} work page.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[FOLKS.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: PAGE.title, path: PAGE.path },
      ]}
      service={{
        name: 'AI video production for tech companies',
        description: `${studio} makes launch films, commercials and brand films for SaaS, AI, AI infrastructure, developer-tools and consumer app companies, with every frame generated by AI and the real product interface, logo and on-screen text set in the edit from the company's own files.`,
        audience: ['B2B SaaS companies', 'AI startups', 'AI infrastructure companies', 'developer-tools companies', 'consumer app companies'],
      }}
    >
      <GuideHero
        eyebrow="Tech companies"
        title="AI video production for tech companies"
        dek="For the head of marketing, founder or brand lead at a US tech company (B2B SaaS, an AI startup, an AI infrastructure or developer-tools company, a consumer app) who needs a launch film, a commercial or a brand film for a product that lives on a screen."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} that makes launch films, commercials and brand films for tech companies across{' '}
          {where}: B2B SaaS, AI startups, AI infrastructure and developer-tools companies, and consumer apps. Every frame
          is generated with AI, and people write, board, edit, mix and grade every film. A generator cannot draw a real
          interface or on-screen text that reads correctly, so your product UI, your logo and every word on screen are
          set in the edit from your own screen recordings and brand files. A film that needs your real founders, team or
          office to appear as themselves needs a camera; everything else about a tech product can be told with
          generated people, places and pictures.
        </p>
        <p>{MARKETS.line}</p>
      </GuideAnswer>

      <GuideSection id="films" eyebrow="What you get" title={`AI commercial production for tech companies: what ${studio} makes`}>
        <p>
          A tech product gives a film very little to look at. The buyer&apos;s problem is a queue, a spreadsheet, a
          pager going off at 2 a.m. or a cloud bill, and the product is a screen or an endpoint. {studio} writes the
          film around a picture of that problem, generates it, and sets the real product into it in the edit.
        </p>
        <GuideTable
          caption={`The films a tech company can brief ${studio} for. Lengths are typical; the length of yours is set at the brief.`}
          head={['Film', 'What it is for', 'What your team sends']}
          rows={[
            [
              'Launch film (30 to 90 seconds)',
              'A new product, a major release, a funding or general-availability announcement, for the launch post, the launch page and the keynote',
              'The one thing the release changes for the customer, and final screens of it',
            ],
            [
              <Link key="c" href="/ai-commercial-production">Commercial</Link>,
              'A 15 to 60 second ad for streaming, YouTube and paid social, with the hooks and cutdowns a performance team tests',
              'The audience, the offer, the approved claims, and the lengths and ratios each placement takes',
            ],
            [
              <Link key="b" href="/ai-brand-film-agency">Brand film</Link>,
              'What the company is for, told as a story, for the homepage, a conference or a fundraise',
              'The belief the viewer should leave with, in your words, and your brand files',
            ],
            [
              'The film that makes an abstract product concrete',
              'A product with nothing to film (HR software, security, data, an API) turned into something a viewer can see',
              'The pain your customer describes in their own words; the picture is written from it',
            ],
            [
              <Link key="a" href="/ai-corporate-video-production">Company film</Link>,
              'A careers page, an all-hands or an about-us page',
              'What the company does and for whom; generated people stand in for staff',
            ],
          ]}
        />
        <p>
          {FOLKS.title} is the fourth row. HR software has nothing to film, so the {FOLKS.durationSeconds}-second spot
          turns the paperwork into a monster: an HR manager is chased down the office hallway by a creature made of
          leave requests and paperwork, until she books a demo. It is {folksKind}, made by {studio} and not commissioned
          by the software company, and it is the only tech film in the portfolio. Every frame is generated. The woman
          has to read as the same person in every shot and the monster has to read as paper, so that is where the
          generation passes went.
        </p>
        <GuideFilm
          id={FOLKS.youtubeId}
          caption={`${FOLKS.title}, ${folksKind} by ${studio} (not commissioned by the company). A ${FOLKS.durationSeconds}-second commercial for an HR software company, every frame generated.`}
        />
        <p>
          The rest of the films {studio} has made are on the <Link href="/work">work page</Link>, with spec work and
          original films labeled as such. {PRODUCTION.summary}
        </p>
      </GuideSection>

      <GuideSection id="interface" eyebrow="The hard part" title="AI tech commercials and the screen: your real UI goes in during the edit" alt>
        <p>
          A generator cannot draw your real interface. It has never seen it, and a dashboard carries hundreds of
          words and numbers that all have to be right. Video models are getting better at a short line of prompted
          text; buttons, tables and menu text still come out as plausible nonsense. In a software ad a wrong screen is
          a wrong claim about the product, so {studio} never asks a generator for one.
        </p>
        <GuideTable
          caption={`What appears on screen in a tech film, what a generator does with it, and where it comes from in a ${studio} film.`}
          head={['On screen', 'What a generator does with it', `In a ${studio} film`]}
          rows={[
            ['Product UI: a dashboard, an app screen', 'Draws buttons, numbers and menus that look right and say nothing', 'The screen is left blank in generation; your screen recording or design export is set in during the edit'],
            ['Code, a terminal, an API response', 'Text-like marks that would not run', 'A real snippet from your docs, typeset in the edit'],
            ['Logo and wordmark', 'Redraws it warped, or close to another company’s', 'Placed from your vector files, never generated'],
            ['Supers, numbers, the URL, the end card', 'Letters that look like text', 'Typeset in the edit from copy your team has approved'],
            ['A phone or laptop in someone’s hands', 'The device holds; the screen is wrong and the fingers may merge', 'Device generated with a blank screen, hands given extra passes, your screen set in'],
            ['Hardware you make: a rack, a chip, a device', 'Something close to a real vendor’s design, sometimes with logo-like marks', 'Any shot that carries a mark is generated again; your own hardware appears only from photos you send'],
          ]}
        />
        <p>
          Every shot that holds a screen is marked on the shot list you approve, with which of your screens goes in it
          and for how long. Because the screens are set in the edit, one that changes before launch is replaced there,
          without regenerating the shot around it. The method for packs, labels and logos is the same one, laid out in{' '}
          <Link href="/guides/ai-commercial-product-accuracy">product and label accuracy in AI commercials</Link>, and a
          20-second software ad boarded shot by shot is in{' '}
          <Link href="/ai-commercial-production#tech">AI commercial production for tech companies</Link>.
        </p>
      </GuideSection>

      <GuideSection id="animation-or-screen-recording" eyebrow="Choosing the format" title="When to use animation instead of screen recording for SaaS">
        <p>
          A screen recording proves the product works. An animated or generated film makes someone want to find out.
          Most SaaS companies need both, for different jobs, and the mistake is using one for the other&apos;s job: a
          launch post that is two minutes of cursor movement, or a help video dressed up as a film.
        </p>
        <GuideTable
          caption={`Which format fits which job for a software company, and who makes it. ${studio} makes the generated films; demos and help videos are your own recordings.`}
          head={['The job', 'Use', 'Why']}
          rows={[
            ['Demo, onboarding, help video, changelog', 'A screen recording, made by your team', 'The viewer already cares and needs to see each click exactly as it is'],
            ['Launch post, launch page, keynote opener', `A generated film from ${studio}, with seconds of your real screen set in`, 'The viewer does not care yet; the film has to show the problem before the product'],
            ['Paid ad on streaming, YouTube or social', `A generated commercial from ${studio}`, 'A stranger decides in the first seconds, and an interface they have never seen will not hold them'],
            ['A product with no screen worth showing: an API, security, infrastructure', `A generated film from ${studio}`, 'There is nothing to record, so the film needs a picture for what the product does'],
            ['An interface that will change before or soon after launch', `A generated film from ${studio}, with short screen inserts`, 'The inserts can be replaced in the edit when the UI changes, and the generated shots around them stay'],
            ['Brand film, careers page, fundraise', `A generated film from ${studio}`, 'The subject is the company and its customers, which no screen shows'],
          ]}
        />
        <p>
          The two also work in one film. A launch film can spend most of its length on generated people and places
          and a few seconds on the real interface, full screen, with one thing highlighted. Those seconds come from
          your recording, so what the viewer sees of the product is the product.
        </p>
      </GuideSection>

      <GuideSection id="launch" eyebrow="AI startups" title="Launch videos for AI startups, and what going viral on X depends on" alt>
        <p>
          {studio} makes launch films for AI startups and does not promise that one will go viral, because nobody can.
          What a studio controls is whether the film is worth watching and passing on, and that comes down to a short
          list:
        </p>
        <ul>
          <li>A stranger understands the idea in the first seconds, with the sound off.</li>
          <li>It shows a problem people in the field recognize as theirs. A monster made of leave requests is a picture an HR manager knows on sight.</li>
          <li>The product appears doing something it really does, from your own screens, long enough to read.</li>
          <li>It is cut for the feed it will run in, and the full film sits on the launch page for the people who click through.</li>
        </ul>
        <p>
          After that, reach depends on distribution: whose account posts it, who reposts it, whether the post lands
          with the release itself, and what you spend promoting it. A studio does not control any of that. If you do
          promote the post, X publishes what its video ads take.
        </p>
        <GuideTable
          caption={
            <>
              From X&apos;s <a href={X_SPECS}>ad creative specifications</a> for video ads, read December 5, 2026. Organic
              posts and other placements have their own limits.
            </>
          }
          head={['X video ad', 'What X says', 'What it means for the launch cut']}
          rows={[
            ['Length', '15 seconds or less is recommended; up to 2 minutes 20 seconds is supported', 'A short cut for the promoted post, the full launch film on the page it links to'],
            ['Captions', 'Closed captioning or text overlays are strongly recommended', 'Supers carry the idea with the sound off, typeset in the edit'],
            ['Branding', 'Highly recommended throughout; a logo should stay in the upper left corner', 'Your logo from your files, with its position decided at the boards'],
            ['Looping', 'Videos under 60 seconds loop', 'Board the last shot so the cut back to the first does not jar'],
            ['Frame', '16:9, 1:1, 9:16, 4:5 and 2:3 are among the supported ratios; X notes that 1:1 and 9:16 pre-roll takes up more of the feed than 16:9', 'A square or vertical cut framed for the feed, with product shots made for that frame'],
          ]}
        />
        <p>
          An AI startup&apos;s film also makes claims about what the model can do. When the FTC announced{' '}
          <a href={FTC_AI_COMPLY}>Operation AI Comply</a> on September 25, 2024, its chair said &ldquo;there is no AI
          exemption from the laws on the books&rdquo; (checked December 2026). A generated shot of your product doing
          something it cannot yet do is a claim in pictures, so {studio} boards each capability as it ships, from your
          own screens of it. Which shots in a generated film need an AI label, state by state, is in{' '}
          <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>. This is not legal advice.
        </p>
      </GuideSection>

      <GuideSection id="ai-infrastructure" eyebrow="AI infrastructure" title="Best video agency for an AI infrastructure company">
        <p>
          A company that sells GPU capacity, a model API, a vector database or a developer tool has even less to film
          than an app does. The product is a rack in a data center, or a request and a response. The agency to
          hire is the one that can put a picture on that and keep every number on screen true. {studio} generates what
          the customer builds with the product and takes everything factual from your team.
        </p>
        <GuideTable
          caption="Examples written for this page. Generation supplies the picture; every word, number and piece of hardware comes from your files."
          head={['You sell', 'What generation shows', 'What comes from your team']}
          rows={[
            ['Compute or a GPU cloud', 'What a customer can now train or ship, and the scale of the room it runs in', 'Regions, capacity and prices as type in the edit; photos of your own hardware'],
            ['A model API', 'The moment in someone’s day when the request goes out and the answer comes back', 'A real request and response from your docs; latency figures your engineers stand behind'],
            ['A data platform or vector database', 'The mess before and the order after, as a physical place', 'Your dashboard screens; a benchmark published with its method'],
            ['A developer tool', 'The developer’s problem at 2 a.m. and the minute it goes away', 'Real terminal output and code, typeset in the edit'],
          ]}
        />
        <p>
          Every number in an infrastructure film is a claim. The FTC alleged that Workado promoted its AI content
          detector as &ldquo;98 percent&rdquo; accurate while independent testing put it at 53 percent on
          general-purpose content, and the <a href={FTC_WORKADO}>order it announced on April 28, 2025</a> requires
          Workado to hold competent and reliable evidence behind any such claim (checked December 2026). So a benchmark
          in a {studio} launch film is one you already publish with its method, set as type from your approved copy. If the film is
          for a fundraise or the careers page, <Link href="/ai-corporate-video-production">AI corporate video
          production</Link> covers that brief. This is not legal advice; your counsel decides what the film can claim.
        </p>
      </GuideSection>

      <GuideSection id="budget" eyebrow="Price" title="How much should a 20-person SaaS company budget for AI video?" alt>
        <p>
          Add up the films you will make this year. For most 20-person SaaS companies that is one launch film with its
          cutdowns. {quote}. In the wider market, AI studios that publish prices start around USD 5,000 for a hero
          film with three cutdowns (published prices, checked October 2026).
        </p>
        <GuideTable
          caption={`The published range is from AI studios' own price pages, checked October 2026, as listed on the AI video production cost page. The ${studio} line is its published starting price.`}
          head={['Budget line', 'What it is', 'Who makes it']}
          rows={[
            ['The launch film and its cutdowns', quote, studio],
            ['Demos, onboarding and help videos', 'Screen recordings of the product as it is', 'Your team'],
            ['Paid promotion', 'Bought in each platform’s ad manager at a budget you set, separate from making the film', 'Your team or your media buyer'],
            ['A second film later in the year', 'A feature ad or a brand film, quoted from its own brief', studio],
          ]}
        />
        <p>
          Decide the split between making the film and promoting it before you ask for quotes. The three sample budgets,
          with a consumer launch and an enterprise team beside the SaaS company, are in{' '}
          <Link href="/blog/how-much-does-ai-video-production-cost">AI video production cost</Link>, and the lines of a
          filmed commercial that a generated one does not have are in{' '}
          <Link href="/guides/ai-commercial-cost">how much an AI commercial costs</Link>.
        </p>
        <h3>What moves the quote for a tech film</h3>
        <GuideTable
          caption={`What ${studio} prices a tech film on, roughly in order of weight.`}
          head={['Driver', 'Why it moves the number']}
          rows={[
            ['Scenes', 'One hallway and one character is a smaller film than five customers in five places, whatever the running time'],
            ['Characters that have to hold', 'One person who must look like the same person across every shot takes more generation passes than a film without a lead'],
            ['Real screens', 'Each screen set into a shot is edit work, and screens that change after the cut is approved mean another pass'],
            ['Devices and hardware', 'A phone in a hand, or your own hardware reproduced from photos, gets the most passes'],
            ['Versions', 'The launch cut, the feed cuts in 1:1 or 9:16, hooks for paid social and any language versions each need an edit, a mix and a check'],
            ['Review rounds', 'Founders, product and legal each reviewing claims and benchmarks adds rounds, and each round can send shots back'],
            ['The date', 'A launch tied to a release date compresses reviews and reruns into fewer days'],
          ]}
        />
      </GuideSection>

      <GuideSection id="process" eyebrow="How it is made" title="How a tech film gets made, and the one thing that needs a camera">
        <ol>
          <li>
            <strong>Brief and files.</strong> What is launching, who has to care, where the film runs and the date.
            With it: screen recordings or design exports of each screen as it ships, logo vectors, brand fonts and
            colors, the approved copy for every line on screen, and the source for every number.
          </li>
          <li>
            <strong>Brand world.</strong> Palette, light, camera language and casting, fixed before the first frame so
            the last shot matches the first.
          </li>
          <li>
            <strong>Script and boards.</strong> Every shot gets framing, movement and length, and every shot that holds
            a screen is marked. You approve the script and the shot list before anything is generated.
          </li>
          <li>
            <strong>Generation passes.</strong> Each shot is generated, checked against its board and generated again.
            Screens stay blank. Faces, hands and devices get the most passes.
          </li>
          <li>
            <strong>Edit, sound, grade.</strong> Your screens, logo and on-screen text are set from your files, then
            voiceover, licensed music, sound design and one grade across the film.
          </li>
          <li>
            <strong>Delivery.</strong> The master and the cuts each feed takes, cut from the same film. Your notes come
            back as a new cut.
          </li>
        </ol>
        <p>
          The schedule is set with you at the brief; what each stage waits on is in{' '}
          <Link href="/guides/how-long-does-an-ai-commercial-take">how long an AI commercial takes</Link>, and the same
          six stages are laid out for a longer film in{' '}
          <Link href="/how-we-make-an-ai-brand-film">how we make an AI brand film</Link>.
        </p>
        <p>
          Every frame {studio} delivers is generated. A film in which your real founders, your real team or your real
          office appear as themselves needs a camera. {studio} tells a founder or team story with generated people
          standing in for them, and tells the customer&apos;s story the same way.
        </p>
      </GuideSection>

      <GuideFit
        title={`Why tech companies hire ${studio}`}
        hire={[
          'A head of marketing at a B2B SaaS company with a release date and a product that exists only on a screen.',
          'A founder of an AI startup who wants a launch film for the announcement post, the launch page and the keynote.',
          'A brand lead at an AI infrastructure or developer-tools company whose product is an API, a cluster or a command line.',
          'A consumer app team that needs a commercial and its feed cuts, with the real app on the phone in every shot.',
          'A paid social lead who needs several hooks and cutdowns from one film to test.',
        ]}
        get={[
          'A script and shot list you approve before anything is generated, with every shot that holds a screen marked.',
          'Your real interface, logo, code and numbers set in the edit from your screen recordings and brand files.',
          'People on every film: the script, the boards, the edit, the sound and the grade.',
          'Faces, hands and devices regenerated until they hold.',
          'The launch cut and the lengths and ratios each feed takes, cut from the same film.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-commercial-production', title: 'AI commercial production', note: 'How a spot is made shot by shot, with a 20-second software ad boarded as an example.' },
          { href: '/ai-brand-film-agency', title: 'AI brand film production', note: 'When the film is about what the company is for rather than one release.' },
          { href: '/ai-corporate-video-production', title: 'AI corporate video production', note: 'Company films for a careers page, an all-hands or a fundraise.' },
          { href: '/guides/ai-commercial-cost', title: 'AI commercial cost', note: 'Which lines of a filmed commercial a generated one keeps and drops.' },
          { href: '/guides/ai-commercial-product-accuracy', title: 'Product and label accuracy', note: 'Why a generator redraws what it is shown, and how real files fix it.' },
        ]}
      />

      <GuideCta
        title="Tell us what you are launching"
        body="Send the product, the release date, where the film will run, and the screens and brand files you have."
      />
    </Guide>
  )
}
