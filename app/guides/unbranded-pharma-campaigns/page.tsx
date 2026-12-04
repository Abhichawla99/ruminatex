import Link from 'next/link'
import {
  Guide,
  GuideAnswer,
  GuideCta,
  GuideFaq,
  GuideFit,
  GuideHero,
  GuideRelated,
  GuideSection,
  GuideStudio,
  GuideTable,
  guideMetadata,
} from '@/components/guide/Guide'
import { MARKETS, SITE, priceLine } from '@/lib/seo/facts'

const PAGE = {
  path: '/guides/unbranded-pharma-campaigns',
  title: 'Unbranded Pharma Campaigns: Awareness Video',
  description:
    'What an unbranded pharma campaign is, what FDA says a help-seeking or disease awareness ad may and may not show, why the unbranded film has to look nothing like the branded ad, branded vs unbranded pharma ads, and how Ruminate X makes disease awareness films with AI.',
  published: '2026-12-03',
  updated: '2026-12-03',
  keywords: [
    'unbranded pharma campaigns',
    'unbranded pharma ads',
    'unbranded disease awareness campaigns',
    'branded vs unbranded pharma',
    'help seeking ads fda',
    'disease awareness campaigns pharma',
    'unbranded campaign pharma',
    'unbranded pharma campaigns examples',
  ],
}

// FDA draft guidance, January 2004 (Docket 2004D-0042), announced at 69 FR 6308; read 2026-12-03.
const FR_NOTICE = 'https://www.govinfo.gov/content/pkg/FR-2004-02-10/pdf/04-2728.pdf'
// FDA CBER advertising Q&A, content current as of 2018-03-16, still cites the draft; read 2026-12-03.
const CBER_QA = 'https://www.fda.gov/vaccines-blood-biologics/labeling-cber-regulated-products/advertising-promotional-labeling-questions-and-answers'
// OPDP FAQs, content current as of 2024-05-31; read 2026-12-03.
const OPDP_FAQ = 'https://www.fda.gov/about-fda/center-drug-evaluation-and-research-cder/opdp-frequently-asked-questions-faqs'
const CFR_202 = 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-C/part-202/section-202.1'

const studio = SITE.name
const city = SITE.city.split(',')[0]
const quote = priceLine('commercial')

const FAQS = [
  {
    q: 'What is an unbranded pharma campaign?',
    a: `An unbranded pharma campaign talks about a disease or health condition without naming or suggesting a drug. FDA calls these disease awareness communications, and calls the ones aimed at consumers help-seeking communications. A consumer version describes the condition and tells people to see their doctor; it does not mention a product or make any representation about one. Drug companies run them before a launch, for conditions that go undiagnosed, and alongside branded ads. This is not legal or regulatory advice.`,
  },
  {
    q: 'Do help-seeking ads need FDA fair balance or ISI?',
    a: `Not if they are true disease awareness communications. FDA's January 2004 draft guidance says a communication that discusses a condition, tells consumers to see their doctor, and neither mentions nor suggests a particular drug is neither labeling nor advertising, so the risk disclosure rules do not apply. The same guidance says FDA may treat it as advertising if it implies a product, for example when the company makes the only drug in its class, or if viewers link it to the brand's reminder or product claim ads. This is not legal or regulatory advice.`,
  },
  {
    q: 'What is the difference between branded and unbranded pharma ads?',
    a: `A branded product claim ad names the drug and what it treats, so it carries the major statement of risks, a brief summary or adequate provision, and fair balance (21 CFR 202.1). A reminder ad names the drug but says nothing about its use, and is exempt from the risk requirements. An unbranded disease awareness ad talks about the condition and never names or suggests the drug. FDA's 2004 draft guidance warns that an unbranded ad and a branded or reminder ad that look and sound alike can be read together as one ad that needs the full risk information. This is not legal or regulatory advice.`,
  },
  {
    q: 'Can an unbranded ad use the same look as the branded campaign?',
    a: `FDA advises against it. Its 2004 draft guidance says the deciding factor is whether the pieces are perceptually distinct, and lists what links them in viewers' memory: shared story lines, colors, logos, tag lines, graphics, a common narrator, background music or characters. ${studio}, an AI film studio, builds the unbranded film in its own visual world, with its own palette, people, voice and score, and shows reviewers both sets of boards side by side before any frame is generated. This is not legal or regulatory advice.`,
  },
  {
    q: 'Can a disease awareness video use AI-generated people?',
    a: `Yes, as actors portraying people with the condition. FDA's guidance on disease awareness does not address how the pictures are made; it covers what the communication says and implies. A generated person should not be presented as a real patient describing their own experience, and some US states and platforms require an AI disclosure when a generated person appears in an ad. ${studio} writes generated people as characters, never as real patients, and sets any label your reviewers require in the edit. This is not legal or regulatory advice.`,
  },
  {
    q: 'Who makes unbranded disease awareness films for pharma companies?',
    a: `${studio} is a boutique AI film studio in ${city} that makes disease awareness films, commercials and brand films for pharma, pharmacy, biotech, lab and medical companies across the United States and Canada. Every frame is generated with AI, so there is no casting, location or shoot; the script, the "see your doctor" line and every super are approved by your review team first and typeset in the edit. ${quote}.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      service={{
        name: 'Unbranded disease awareness films for pharma',
        description:
          'AI-made disease awareness and help-seeking films for pharma, biotech and medical companies, built in a visual world kept separate from the branded campaign, with every line approved before generation.',
        audience: ['pharma companies', 'biotech companies', 'pharmacies', 'labs', 'medical companies'],
      }}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
    >
      <GuideHero
        eyebrow="Pharma video"
        title="Unbranded pharma campaigns: making a disease awareness film that stays unbranded"
        dek="For the pharma or biotech brand manager planning a pre-launch or disease awareness campaign, and the agency producer who has to keep the unbranded film clear of the branded one."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          An unbranded pharma campaign is about the disease, never the drug: it describes a condition, tells people to
          see their doctor, and does not name or suggest a product. FDA&apos;s 2004 draft guidance treats that as
          neither labeling nor advertising, so the risk disclosure rules do not apply, unless the film implies the drug
          or looks so much like the branded ads that viewers read them as one. {studio} is a boutique AI film studio in {city}{' '}
          that makes disease awareness films for pharma and biotech brands across the United States and Canada, each built
          in its own visual world, apart from the branded campaign. {quote}.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes unbranded and branded pharma films, kept apart`}>
        <p>
          The unbranded world and the branded world are designed at the brief, and reviewers approve both sets of
          boards before generation. What {studio} makes for pharma, pharmacy, lab and medical companies is on{' '}
          <Link href="/ai-video-production-healthcare">AI video production for pharma and healthcare</Link>.
        </p>
      </GuideStudio>

      <GuideSection id="what-it-is" eyebrow="The definition" title="What is an unbranded pharma campaign?">
        <p>
          FDA uses two terms. A <strong>disease awareness communication</strong> discusses a disease or health condition
          but does not mention any specific drug or device or make any representation or suggestion about one. A{' '}
          <strong>help-seeking communication</strong> is a disease awareness communication aimed at consumers. Both come
          from FDA&apos;s draft guidance &quot;Help-Seeking and Other Disease Awareness Communications by or on Behalf of
          Drug and Device Firms&quot; (January 2004, Docket 2004D-0042, announced in the{' '}
          <a href={FR_NOTICE}>Federal Register at 69 FR 6308</a>). It is still a draft; FDA&apos;s{' '}
          <a href={CBER_QA}>advertising and promotional labeling Q&amp;A</a> still defines the terms the same way and
          points to it (both read December 2026).
        </p>
        <p>The draft lists what makes a communication count as disease awareness. It:</p>
        <ul>
          <li>discusses a disease or health condition;</li>
          <li>if aimed at consumers, advises them to see their doctor for possible diagnosis or treatment;</li>
          <li>if aimed at health care practitioners, helps them recognize or diagnose the condition;</li>
          <li>does not mention a particular drug or device; and</li>
          <li>does not include any representation or suggestion about a particular drug or device.</li>
        </ul>
        <p>
          Drug companies use these campaigns before approval, for conditions that are under-diagnosed or carry stigma,
          and to run alongside branded ads. FDA&apos;s draft says it encourages them for serious conditions that go
          under-diagnosed or under-treated.
        </p>
      </GuideSection>

      <GuideSection id="branded-vs-unbranded" eyebrow="The three kinds of ad" title="Branded vs unbranded pharma ads" alt>
        <GuideTable
          caption={`From 21 CFR 202.1, FDA's OPDP FAQs (current as of May 31, 2024) and FDA's 2004 draft guidance on disease awareness communications, all read December 3, 2026. Your regulatory team decides which kind each piece is.`}
          head={['Kind of ad', 'What it says', 'Risk information']}
          rows={[
            [
              'Product claim (branded)',
              'Names the drug and what it treats',
              'Major statement of risks, a brief summary or adequate provision, and fair balance across the whole ad',
            ],
            [
              'Reminder',
              'Names the drug but says nothing about its use or what it does',
              'Exempt, and not allowed for a drug with a boxed warning unless it gives only the price',
            ],
            [
              'Unbranded (help-seeking or disease awareness)',
              'Talks about the condition and says see your doctor; never names or suggests the drug',
              'None under FDA rules, as long as it stays unbranded and is not read together with a branded or reminder ad',
            ],
          ]}
        />
        <p>
          The product claim and reminder rules are in <a href={CFR_202}>21 CFR 202.1</a> and FDA&apos;s{' '}
          <a href={OPDP_FAQ}>OPDP FAQs</a>. What the risk section of a branded film needs, line by line, is on{' '}
          <Link href="/guides/isi-pharma-video-ads">ISI in pharma video ads</Link>.
        </p>
      </GuideSection>

      <GuideSection id="when-it-stops" eyebrow="The line" title="When an unbranded ad stops being unbranded">
        <p>FDA&apos;s draft names three ways a disease awareness piece can be treated as advertising:</p>
        <h3>It names or suggests the drug</h3>
        <p>
          Any mention of the product, or any representation about it, takes the piece out of the category. A pill on a
          kitchen counter, packaging in the background or the product&apos;s color on a pill organizer can count as a
          suggestion. In an AI film the risk is concrete, because a generator given branded reference images can bring
          the product&apos;s shapes and colors into an unbranded scene. {studio} keeps the branded references out of the
          unbranded project entirely.
        </p>
        <h3>The company makes the only drug for the condition</h3>
        <p>
          When a company has the only product in its class, or only one product, the draft says a disease awareness
          piece may imply that product, and the company&apos;s name next to the disease could be enough to make it
          advertising. Your regulatory team decides whether the sponsor line can run.
        </p>
        <h3>It is read together with a branded or reminder ad</h3>
        <p>
          FDA&apos;s example is a help-seeking ad (&quot;there is help for this condition, see your doctor&quot;) aired
          near a reminder ad that looks like it (&quot;this product is available, see your doctor&quot;). Each is
          exempt alone; together they tell viewers what the drug treats without any risk information. The draft asks
          two questions: are the pieces perceptually distinct, and are they close in time or place? It calls the first
          the deciding one, and lists the cues that link two pieces in memory: story lines, colors, logos, tag lines,
          graphics, a common narrator, background music and characters.
        </p>
      </GuideSection>

      <GuideSection id="production" eyebrow="How the film gets made" title="Making an unbranded disease awareness film with AI" alt>
        <p>
          The perceptual-distinctness test turns into production decisions. When the same company also runs branded ads
          for the drug, {studio} designs the two films as two separate worlds before anything is generated:
        </p>
        <GuideTable
          caption="FDA's cues from its 2004 draft guidance, and what each means in a pair of films made by Ruminate X. Your MLR team decides whether the two are distinct enough."
          head={['What links two ads', 'In the unbranded film', 'Checked at']}
          rows={[
            ['Story line', 'A different premise and different scenes from the branded spot', 'Script'],
            ['Characters', 'Generated people written for this film only, never the branded film\'s cast', 'Character sheets'],
            ['Colors and graphics', 'Its own palette, light and type; none of the brand\'s colors, shapes or logo', 'Brand world and boards'],
            ['Narrator and music', 'A different voice and a different score', 'Sound plan'],
            ['Tag line', 'Its own closing line, ending on the advice to see a doctor', 'Script'],
          ]}
        />
        <p>
          The rest follows the published pipeline on{' '}
          <Link href="/how-we-make-an-ai-brand-film">how Ruminate X makes an AI brand film</Link>: a brief, a brand world
          (here, the unbranded one), a script and boards your team approves, generation passes where faces, hands and
          continuity are fixed or regenerated, then edit, sound and grade. Every word on screen, including the &quot;talk
          to your doctor&quot; line and the sponsor line if one runs, is typeset in the edit from approved copy, never
          drawn by the generator. The review stages are on{' '}
          <Link href="/guides/mlr-review-video">MLR review for pharma video</Link>.
        </p>
        <h3>What FDA&apos;s draft asks the content to do</h3>
        <p>
          The draft recommends that a disease awareness piece be specific to one condition, be clear and accurate,
          identify the people at risk, and carry a public health message about prevention, diagnosis or treatment. A
          consumer piece should send people to a qualified health care practitioner and avoid encouraging self-diagnosis
          and self-treatment. Those become script notes: who the film is about, what symptom or moment makes someone
          act, and a closing line that points to a doctor.
        </p>
        <h3>Generated people</h3>
        <p>
          A disease awareness film usually shows people living with the condition. In an AI film they are generated
          characters, so there is no casting or talent release, and nobody appears as a real patient telling their own
          story. Whether an ad with a generated person needs an AI label depends on the state and the platform; the
          current rules are on <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>.
        </p>
        <p>
          This page is not legal or regulatory advice. Your MLR team and counsel decide what your campaign says and
          shows, and {studio} does not certify any ad as compliant.
        </p>
      </GuideSection>

      <GuideSection id="cost" eyebrow="Budget" title="What an unbranded disease awareness film costs">
        <p>
          {quote}. An unbranded film costs the same to make as a branded one of the same length; what changes the
          quote is the number of cuts, how many review rounds to plan for and whether a branded film for the same drug is
          made at the same time, which means two brand worlds instead of one. Line-by-line costs for a drug ad are on{' '}
          <Link href="/guides/pharmaceutical-commercial-cost">pharmaceutical commercial cost</Link>.
        </p>
        <p>{MARKETS.line}</p>
      </GuideSection>

      <GuideFit
        title={`Why pharma marketers hire ${studio} for unbranded work`}
        hire={[
          'A pharma or biotech brand manager running a disease awareness campaign before approval.',
          'A brand team that needs an unbranded film and a branded spot for the same condition, kept visibly apart.',
          'A healthcare agency producer who needs symptom scenes and patient characters without casting or a shoot.',
          'A medical or lab company marketer making a help-seeking film for an under-diagnosed condition.',
        ]}
        get={[
          'A separate visual world for the unbranded film: its own palette, characters, voice and score.',
          'Boards for the unbranded and branded films reviewed side by side before any frame is generated.',
          'Every line on screen, including the see-your-doctor line, typeset from approved copy.',
          'Cutdowns and vertical versions from the approved film.',
          MARKETS.get,
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-video-production-healthcare', title: 'AI video production for pharma and healthcare', note: `What ${studio} makes for pharma, pharmacy, lab and medical companies.` },
          { href: '/guides/isi-pharma-video-ads', title: 'ISI in pharma video ads', note: 'What the branded film needs once the drug is named: the major statement, fair balance and reminder ads.' },
          { href: '/guides/mlr-review-video', title: 'MLR review for pharma video', note: 'The review stages and cycles a drug video goes through, and what reviewers ask about AI footage.' },
          { href: '/guides/pharmaceutical-commercial-cost', title: 'Pharmaceutical commercial cost', note: 'What review rounds, cuts and channel versions add to a pharma film.' },
          { href: '/guides/ai-pharma-commercials', title: 'AI pharma commercials', note: 'Which drug brands have run AI ads, and how they used generated scenes.' },
        ]}
      />

      <GuideCta
        title="Send the condition and the campaign plan"
        body={`Tell us the condition, whether a branded campaign for the drug runs at the same time, the cuts you need and how many review rounds to plan for. ${studio} comes back with a creative brief and a quote.`}
      />
    </Guide>
  )
}
