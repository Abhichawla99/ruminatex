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
  GuideTable,
  GuideFilm,
  film,
  guideMetadata,
} from '@/components/guide/Guide'
import { BUYERS, MARKETS, OFFERS, PRODUCTION, REFERENCE_PROJECT, SITE, inSentence, priceLine } from '@/lib/seo/facts'

const studio = SITE.name
const city = SITE.city.split(',')[0]
const joinAnd = (items: readonly string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items.join('')
const offer = (key: string) => {
  const found = OFFERS.find((o) => o.key === key)
  if (!found) throw new Error(`Unknown offer "${key}". Add it to lib/seo/facts.ts first.`)
  return found
}

/** What Ruminate X makes for healthcare buyers, from OFFERS, with what each one is for in this field. */
const HEALTH_OFFERS = [
  {
    key: 'commercial',
    use: 'Consumer ads for a pharmacy, clinic or lab service, disease-awareness spots that do not promote a product, and branded drug ads with the major statement typeset and timed to the voiceover, for TV, streaming, web and social. Your MLR team decides where awareness ends and promotion begins.',
  },
  {
    key: 'brand-film',
    use: 'What a pharma company, pharmacy group or lab stands for, for the homepage, investors, conferences and recruiting. Science appears as light, particles, scale and motion, the feeling of a cell rather than a specific receptor, and your medical reviewer checks every science shot.',
  },
  {
    key: 'about-us',
    use: 'A film that introduces a medical company, its mission or its work. Every frame is generated, so the film tells the story with generated people, places and products, not footage of your staff, labs or clinics.',
  },
  {
    key: 'product-visuals',
    use: "Product films and stills for a pharmacy's own range, a device, a test kit or a pack. The real product is set in the edit from your product files, so what is on screen is your product and not the generator's guess at it.",
  },
  {
    key: 'avatar',
    use: 'A generated presenter who reads approved copy, for training, internal updates and service explainers. A generated presenter never speaks as a clinician, and your reviewers decide whether the video carries an AI label.',
  },
]
const healthOffers = joinAnd(HEALTH_OFFERS.map(({ key }) => inSentence(offer(key).name)))
const healthBuyers = joinAnd(BUYERS.filter((b) => /pharma|labs|medical/.test(b)))
const markets = joinAnd(MARKETS.served)
const trail = film('LYA3Do3KEN0')
const spec = film('Zytga7zsShI')

const PAGE = {
  path: '/ai-video-production-healthcare',
  title: 'Pharmaceutical Video Production with AI',
  description: `Pharmaceutical video production from ${studio}, an AI film studio: ${healthOffers} for ${healthBuyers} across the ${markets}. Every frame is generated with AI, and every claim, the ISI and the fair-balance text are set in the edit from MLR-approved copy. Which pharma video formats AI can make, what they cost, biotech and clinic videos, and the FDA rules.`,
  published: '2026-03-07',
  updated: '2026-12-05',
  keywords: [
    'pharmaceutical video production company',
    'pharmaceutical video production',
    'pharma video production',
    'how much does it cost to hire a video production company',
    'ai video agency for pharma marketing',
    'ai video for pharma marketing',
    'ai video production healthcare',
    'fda rules for prescription drug tv ads',
    'can i use ai to make a marketing video',
    'medical ai video',
    'ai doctor video',
    'biotech video production',
    'biotech company video',
    'video ads for glp-1 clinics',
    'ai video generation for healthcare ads',
    'weight loss clinic marketing',
    'how much does a pharmaceutical commercial cost',
  ],
}

const CFR = 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-C/part-202/section-202.1'
const CANADA_RX = 'https://laws-lois.justice.gc.ca/eng/regulations/C.R.C.,_c._870/section-C.01.044.html'
const HC_ADS = 'https://www.canada.ca/en/health-canada/services/drugs-health-products/regulatory-requirements-advertising.html'
const CCN_RULE = 'https://www.govinfo.gov/content/pkg/FR-2023-11-21/pdf/2023-25428.pdf'
const RISK_GUIDANCE = 'https://www.fda.gov/media/76269/download'
const LINZESS = 'https://www.fda.gov/media/188750/download'
const VONJO = 'https://www.fda.gov/media/191036/download'
const FDA_SEPT = 'https://www.fda.gov/news-events/press-announcements/fda-launches-crackdown-deceptive-drug-advertising'
const IRB_ADS = 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/recruiting-study-subjects'
const AGENDA = 'https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0910-AJ14'
const FDA_TELEHEALTH_LETTERS = 'https://www.fda.gov/news-events/press-announcements/fda-warns-30-telehealth-companies-against-illegal-marketing-compounded-glp-1s'
const FDA_TELEHEALTH_RULES = 'https://www.fda.gov/drugs/human-drug-compounding/fda-telehealth-companies-what-know-when-promoting-compounded-drugs'
const META_RX = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/drugs-pharmaceuticals/'
const META_HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/'
const GOOGLE_RX = 'https://support.google.com/adspolicy/answer/15598647'

const FAQS = [
  {
    q: 'Which pharmaceutical video production company makes videos with AI?',
    a: `${studio}, an AI film studio in ${city} that works with brands across the ${markets}, makes ${healthOffers} for ${healthBuyers}. Every frame is generated with AI, and people write, board, edit, mix and grade every film. Your medical, legal and regulatory (MLR) reviewers sign off on every claim, and ${studio} sets each claim, the ISI and the fair-balance text in the edit from the copy they approved, never in the generator.`,
  },
  {
    q: 'Who makes biotech company videos with AI?',
    a: `${studio}, an AI film studio in ${city}, makes investor and platform films, conference openers and recruiting films for biotech and lab companies, with every frame generated by AI. The science is shown as light, scale and motion, and every claim, figure and pipeline stage is typeset in the edit from copy your team approved. A walkthrough of your real lab or facility needs a camera, so ${studio} does not make those. ${priceLine('brand-film')}.`,
  },
  {
    q: 'Can a clinical trial recruitment video be made with AI?',
    a: "The pictures can be generated, but the ad still goes to the IRB first. FDA's information sheet on recruiting study subjects says the IRB reviews recruitment ads, including the final audio or video for broadcast, and that an ad should not claim the product is safe or effective, should not call it a new treatment without saying it is investigational, and should not promise free medical treatment (FDA, checked November 2026). Generated people in a recruitment ad should never read as real participants. This is not legal or regulatory advice.",
  },
  {
    q: 'Can I use AI to make a marketing video for a pharma or medical brand?',
    a: `Yes. Nothing in the US or Canadian drug-advertising rules forbids AI-generated footage; the rules govern what the ad says and how risk information is shown, whoever made the pictures. The video still goes through your medical, legal and regulatory (MLR) review, and your reviewers decide whether AI imagery of patients or clinicians needs a label. ${studio} makes these films with every claim and the safety information set in the edit from the copy your reviewers approved. This is not legal or regulatory advice.`,
  },
  {
    q: 'Which AI tool is best for the pharmaceutical industry?',
    a: `For a consumer ad, brand film or company film, the generator matters less than who directs it. Generators draw text as shapes and invent plausible anatomy, so a drug or health film needs a studio that checks every science shot against your references, regenerates the shots that fail, and typesets every claim, the ISI and the fair-balance text in the edit. ${studio}, an AI film studio in ${city}, makes films that way for ${healthBuyers}, and your MLR reviewers sign off on every claim.`,
  },
  {
    q: 'How much does it cost to hire a pharmaceutical video production company?',
    a: `${priceLine('commercial')}. That quote has no crew, cast, location or cleanroom booking in it, because every frame is generated. The price moves with length, the number of scenes, how exactly your pack or device has to appear, the number of versions and cutdowns, and how many MLR review rounds your team needs. There is no shoot to pay for, but each review round is a new cut, so ${studio} plans the rounds into the schedule at the brief.`,
  },
  {
    q: 'Do AI-generated patients or doctors in an ad have to be disclosed?',
    a: 'Platform rules apply: YouTube asks for disclosure when realistic content is made or meaningfully altered with AI (YouTube Help, checked September 2026). Beyond that, whether an AI-generated person who looks like a patient or clinician needs a super on screen is a question for your MLR team and counsel. A label stops viewers reading a realistic generated doctor as a real one.',
  },
  {
    q: 'Can an AI video ad be made for a GLP-1, TRT or HRT clinic?',
    a: `Yes, with the claims kept inside what FDA and the ad platforms allow. ${studio}, an AI film studio in ${city}, makes video ads for medical clinics with generated people and settings, and sets every claim and disclosure in the edit from copy the clinic's counsel approved. FDA's page for telehealth companies promoting compounded drugs says an ad must not call a compounded drug a generic or the same as an approved drug, call it FDA-approved, claim it is clinically proven to work like an approved drug, or say it comes from an FDA-approved pharmacy (FDA, checked November 2026). Meta also requires telehealth advertisers of prescription drugs to be certified with LegitScript and bars weight-loss ads that promise an outcome in a set time without qualifiers. This is not legal or regulatory advice.`,
  },
  {
    q: "What are the FDA's rules for prescription drug ads?",
    a: 'A consumer TV or video ad for a prescription drug must state the major side effects and contraindications (the major statement) and keep a fair balance between benefit and risk information (21 CFR 202.1). Since November 20, 2024 the major statement must be in plain language, spoken and shown as on-screen text at the same time, easy to read, and free of sounds or visuals likely to interfere with understanding it. The rules apply the same way to AI-generated footage. This is not legal or regulatory advice.',
  },
  {
    q: 'How does an AI pharma video handle the ISI?',
    a: `In a ${studio} film the important safety information (ISI) and the major statement are approved by your MLR team before anything is generated, typeset in the edit from that copy (never drawn by the generator), and run over calm, boarded shots so nothing on screen competes with them. Every cutdown and aspect ratio keeps its own risk section. ${studio} is a boutique AI film studio in ${city} that makes pharma, pharmacy, lab and medical films across the United States and Canada. This is not legal or regulatory advice.`,
  },
  {
    q: 'Are pharmaceutical commercials going to be banned?',
    a: 'No ban has been proposed. In September 2025 a presidential memorandum told HHS to increase the risk information drug ads must carry, and FDA sent letters to drug companies about misleading ads. FDA\'s regulatory agenda lists a proposed rule, planned for December 2026, that would require broadcast drug ads to carry the full risk information inside the ad instead of pointing to a website or phone number. FDA\'s own summary says it is not a ban (reginfo.gov, RIN 0910-AJ14, checked October 2026).',
  },
  {
    q: 'Can Canadian pharma companies run consumer video ads for prescription drugs?',
    a: 'Only in a narrow form. Section C.01.044 of Canada\'s Food and Drug Regulations limits prescription drug advertising to the general public to the brand, proper and common name, price and quantity. Whether a disease-awareness or brand film counts as drug advertising is a call for your regulatory team; PAAB and Ad Standards give advisory opinions on consumer messages (Health Canada, checked September 2026).',
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[trail.youtubeId, spec.youtubeId]}
      service={{
        name: 'Pharmaceutical video production',
        description: `${studio} makes ${healthOffers} for pharma companies, pharmacies, labs and medical companies, with every frame generated by AI and every claim, the ISI and the fair-balance text set in the edit from MLR-approved copy.`,
        audience: ['pharma companies', 'pharmacies', 'labs', 'medical companies'],
      }}
    >
      <GuideHero
        eyebrow="Pharma, biotech, pharmacy, labs, medical"
        title="Pharmaceutical video production, made with AI"
        dek="For the pharma brand manager, pharmacy marketing lead, lab or diagnostics marketer, or medical company comms head who wants a film or ad made with AI and needs every claim in it to get through MLR."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a boutique AI film studio that makes pharmaceutical videos ({healthOffers}) for {healthBuyers} across the{' '}
          {markets}. Every frame is generated by AI, and people write, board, edit, mix and grade every film. The films go through the same medical, legal
          and regulatory (MLR) review as filmed work: your reviewers sign off on every claim, and {studio} sets each claim,
          the ISI and the fair-balance text in the edit from the copy they approved, never in the generator.{' '}
          {priceLine('commercial')}. The US and Canadian drug-advertising rules apply the same way whether the pictures were
          filmed or generated.
          {' '}{MARKETS.line}{' '}
          US brands: <Link href="/markets/ai-video-production-usa">AI commercial production for US brands</Link>.
        </p>
      </GuideAnswer>

      <GuideSection eyebrow="What we make" title={`What ${studio} makes for pharma, pharmacy, lab and medical companies`}>
        <p>
          {studio} makes films for {healthBuyers}. {PRODUCTION.summary}
        </p>
        <ul>
          {HEALTH_OFFERS.map(({ key, use }) => {
            const o = offer(key)
            return (
              <li key={key}>
                <strong>{o.path ? <Link href={o.path}>{o.name}</Link> : o.name}.</strong> {use}
              </li>
            )
          })}
        </ul>
      </GuideSection>

      <GuideSection id="formats" eyebrow="Formats" title="Pharmaceutical video formats, and which ones are made with AI" alt>
        <p>
          A pharmaceutical video production company is usually asked for the same handful of formats. {studio} makes
          the ones a camera is not needed for, with every frame generated. Two kinds of pharma video need a camera
          pointed at something real: a patient or doctor speaking as themselves, and your own plant or lab. Those are
          filmed, and {studio} does not film.
        </p>
        <GuideTable
          caption={`Pharma video formats by audience, and whether ${studio} makes them with AI. Formats from the services pharma buyers ask production companies for (Google US, November 2026).`}
          head={['Format', 'Who it is for', `Made by ${studio} with AI?`]}
          rows={[
            ['Branded TV or streaming commercial', 'Patients and consumers', 'Yes. The major statement typeset and timed to the voiceover, with calm shots under it'],
            ['Disease-awareness film', 'Patients and consumers', 'Yes. Your MLR team decides where awareness ends and promotion begins'],
            ['Social cutdowns of a spot', 'Patients on Meta, YouTube and TikTok', 'Yes, cut from the same film, with the risk information carried into every version'],
            ['Brand or company film', 'Investors, partners, recruits, the homepage', 'Yes, told with generated people, places and products'],
            ['HCP product explainer', 'Doctors, nurses and pharmacists', 'Yes, with every claim and reference typeset in the edit; the science shown as light and scale, checked by your medical reviewer'],
            ['Sales force or training video', 'Reps and internal teams', 'Yes, with a generated presenter reading approved copy, never speaking as a clinician'],
            ['Convention booth loop', 'A meeting floor, often with no sound', 'Yes, cut to work silent'],
            ['Mechanism of action animation', 'HCPs and medical reviewers', 'Not with a generator alone: the structures have to be modelled from your data'],
            ['Patient or KOL testimonial', 'Patients and HCPs', 'No. A real patient or doctor speaking about a real experience has to be filmed'],
            ['Facility or cleanroom tour', 'Partners, auditors, investors', 'No. It has to show your real site'],
          ]}
        />
        <p>
          Generated people in a {studio} film are portrayals: none of them is scripted as a real patient or a real doctor,
          and none gives a first-person account of a result. Why a mechanism of action has to be modelled, and what a
          minute of medical animation costs, is in <Link href="/guides/ai-medical-animation">medical animation cost</Link>.
          What a branded drug spot costs end to end, airtime included, is in{' '}
          <Link href="/guides/pharmaceutical-commercial-cost">pharmaceutical commercial cost</Link>.
        </p>
      </GuideSection>

      <GuideSection id="work" eyebrow="The work" title={`What ${studio} has made, and what you can watch`}>
        <p>
          A recent {studio} project in this field is {REFERENCE_PROJECT.what}, at {REFERENCE_PROJECT.price}. The client
          is not named here, and the film is not on this page. What you can watch is the craft a health film depends on:
          faces and hands that hold up in close-up, light that stays the same from shot to shot, and a real product that
          stays exactly itself.
        </p>
        <GuideFilm
          id={trail.youtubeId}
          caption={`${trail.title}, a ${studio} original film (${trail.durationSeconds} seconds): people in motion and faces in close-up, every frame generated with AI.`}
        />
        <GuideFilm
          id={spec.youtubeId}
          caption={`${spec.title}, a spec commercial (${spec.durationSeconds} seconds), not client work: a real product kept accurate across every shot, the job a pack, pen or inhaler needs in a drug ad.`}
        />
        <p>
          What a drug ad costs to make, and which lines MLR review, the major statement and the channel versions add, is on{' '}
          <Link href="/guides/pharmaceutical-commercial-cost">pharmaceutical commercial cost</Link>.
        </p>
      </GuideSection>

      <GuideSection id="biotech" eyebrow="Biotech" title="Biotech company videos made with AI" alt>
        <p>
          A biotech company video is usually made for one of four audiences: investors, partners at a conference, people
          the company wants to hire, and, once a product is in trials, patients. {studio} makes the first three with every
          frame generated. The platform, the target or the cell is shown as light, scale and motion, and every claim,
          figure and pipeline stage is typeset in the edit from copy your team approved, so nothing on screen says more
          than your data does.
        </p>
        <GuideTable
          caption="The biotech video formats companies order, and which of them an AI-only studio can make. Mechanism of action and facility work is explained below the table."
          head={['Format', 'What it is for', `Made by ${studio} with AI?`]}
          rows={[
            ['Investor or platform film', 'Fundraising, the website and partnering meetings: what the platform does and why it matters', 'Yes. The science as atmosphere and metaphor; every number and stage set in the edit'],
            ['Conference opener or booth loop', 'A screen at a meeting, often played without sound', 'Yes. Cut to work silent, with every line of text set in the edit'],
            ['Recruiting or about-us film', 'Who the company is and what it is working on', 'Yes, told with generated people and places, not footage of your staff or lab'],
            ['Mechanism of action animation', 'How a drug binds or acts, compared by reviewers with the label or published data', 'Not with a generator alone: the structures have to be modelled from data'],
            ['Facility or lab walkthrough', 'Your real cleanroom, bioreactors or line, for partners and auditors', 'No. It has to show your real facility, which needs a camera'],
            ['Clinical trial recruitment video', 'Invites patients to enrol in a study', 'Possible, after your IRB approves the ad'],
          ]}
        />
        <h3>What a biotech company video can show when it is generated</h3>
        <p>
          A generator draws a cell or a molecule from its training data, not from your structures, so it comes out
          plausible rather than correct. That is fine for a film where the science sets the mood and wrong for anything a
          reviewer will check against your data. Why a mechanism of action has to be modelled, and what that costs a
          minute, is in <Link href="/guides/ai-medical-animation">medical animation cost</Link>.
        </p>
        <h3>Recruitment videos and the IRB</h3>
        <p>
          FDA&apos;s information sheet on <a href={IRB_ADS}>recruiting study subjects</a> says the IRB reviews recruitment
          ads, including the final audio or video tape for broadcast. The ad should not claim, outright or by implication,
          that the product is safe or effective, should not call it a &ldquo;new treatment&rdquo; without saying it is
          investigational, and should not promise &ldquo;free medical treatment&rdquo; (checked November 2026). Generated
          people in a recruitment ad are portrayals and are never scripted as real participants. This is not legal or
          regulatory advice; your IRB, regulatory team and counsel decide.
        </p>
        <p>
          {priceLine('brand-film')}. A biotech film is priced by length, the number of scenes and how many review rounds
          your science and legal teams need.
        </p>
      </GuideSection>

      <GuideSection id="clinics" eyebrow="Clinics" title="Video ads for GLP-1, TRT and HRT clinics">
        <p>
          A weight-loss, testosterone or hormone clinic, in person or telehealth, usually needs short video ads for Meta,
          Google and YouTube, and sometimes a TV spot. {studio} makes them with generated people and settings, and sets
          every claim, price and disclosure in the edit from the copy your counsel approved. Two sets of rules decide what
          those ads can say and show before anyone looks at the pictures.
        </p>
        <h3>What FDA has told telehealth companies about compounded drugs</h3>
        <p>
          On March 3, 2026 FDA announced <a href={FDA_TELEHEALTH_LETTERS}>warning letters to 30 telehealth companies</a>{' '}
          over compounded GLP-1 marketing, citing claims that implied the compounded drug was the same as an approved one
          and drugs branded with the telehealth company&apos;s own name without saying who compounded them. FDA&apos;s page{' '}
          <a href={FDA_TELEHEALTH_RULES}>for telehealth companies promoting compounded drugs</a> (current as of June 15,
          2026, checked November 2026) lists five practices it treats as false or misleading:
        </p>
        <ol>
          <li>Branding that implies the telehealth company is the compounder.</li>
          <li>Calling a compounded drug a generic of, or the same as, an FDA-approved drug.</li>
          <li>Saying a compounded drug is FDA-approved or has been evaluated by FDA for safety and effectiveness.</li>
          <li>Saying it is clinically proven to produce the same result as an approved drug.</li>
          <li>Saying it comes from an FDA-approved or FDA-licensed pharmacy. FDA does not approve or license any facility.</li>
        </ol>
        <p>
          In a video those rules reach past the voiceover. A super that names an approved drug next to your product, a
          generated pen or vial dressed to look like a branded one, and an &ldquo;FDA&rdquo; badge on screen all
          carry a claim. {studio} boards every shot so your reviewers can strike those before anything is generated. FDA&apos;s page
          covers other compounded drugs as well as GLP-1s, so a clinic prescribing compounded hormones should read it
          the same way. A clinic that prescribes only FDA-approved products works under the prescription
          drug ad rules further down this page.
        </p>
        <h3>The platform gates</h3>
        <p>
          Meta&apos;s <a href={META_RX}>drugs and pharmaceuticals policy</a> requires online pharmacies and telehealth
          providers advertising prescription drugs to be certified with LegitScript, authorized by Meta, and to target
          only people 18 or older in the United States, Canada or New Zealand. Its{' '}
          <a href={META_HEALTH}>health and wellness policy</a> bars statements that a viewer&apos;s appearance is
          inferior, close-ups of pinched fat and promised outcomes in a set time without qualifiers; the line on
          side-by-side before-and-after comparisons was removed in July 2026. Google requires{' '}
          <a href={GOOGLE_RX}>certification for prescription drug services</a>, including online pharmacies and
          telemedicine providers (Meta&apos;s pages checked December 2026, Google&apos;s November 2026). Certification is the clinic&apos;s job and comes before the
          media buy; the creative still has to pass review ad by ad.
        </p>
        <h3>What a generated clinic ad shows</h3>
        <p>
          Generated people are portrayals. In a {studio} clinic ad none of them tells the viewer how much weight they lost
          or how their levels changed, no frame sets a before body beside an after body, and a generated person in scrubs
          never speaks as your clinician. What the ad can carry is the service, the process (a consult, a prescription
          when appropriate, follow-up) and the price, all typeset from approved copy. {priceLine('commercial')}. This is
          not legal or regulatory advice; your counsel decides what each ad says.
        </p>
        <p>
          What FDA, DEA, the FTC, Meta and Google each say about these ads, with a shot-by-shot table, is on <Link href="/guides/glp-1-trt-hrt-clinic-video-ads">GLP-1, TRT and HRT clinic video ads</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="MLR review" title="How every claim gets through MLR" alt>
        <p>
          Your medical, legal and regulatory reviewers sign off on every word and every frame. {studio} builds the film so
          they can:
        </p>
        <ol>
          <li>
            <strong>Approved copy comes first.</strong> Your MLR team approves the script, the claims, the references, the
            ISI and the fair-balance text before a frame is generated, so the pictures are made to fit approved words.
          </li>
          <li>
            <strong>Boards before generation.</strong> Reviewers see the script broken into shots, with framing, motion and
            duration, before anything is generated, and can strike a shot that implies a claim the copy does not make.
          </li>
          <li>
            <strong>Every claim is set in the edit.</strong> Each claim, the product name, the ISI and the fair-balance text
            are typeset in the edit from the approved copy, never drawn by the generator, so reviewers approve exact words.
          </li>
          <li>
            <strong>Calm shots under the major statement.</strong> The pictures behind the risk information are chosen to
            sit still, because FDA bars visual elements likely to interfere with it.
          </li>
          <li>
            <strong>Science checked against your references.</strong> Your reference images go in the brief, and your
            medical reviewer sees every science shot at the board and rough-cut stages. A shot that reads as a wrong
            mechanism is regenerated or cut.
          </li>
          <li>
            <strong>No generated person speaks as a real one.</strong> Generated people are portrayals. None makes a
            first-person claim about a result, and whether they carry an AI label is agreed with your reviewers at the
            brief.
          </li>
          <li>
            <strong>Notes come back as a new cut.</strong> Boards and reference frames lock the characters, sets and light,
            so a shot regenerated after review still matches the frames already approved.
          </li>
        </ol>
        <p>
          {priceLine('commercial')}, and the quote counts the MLR rounds your calendar needs, because each round is a new
          cut. What MLR stands for, what reviewers see at each stage of a video and what a review cycle is are on{' '}
          <Link href="/guides/mlr-review-video">MLR review for pharma video</Link>. Ownership and licensing clauses for a commissioned AI film are in{' '}
          <Link href="/guides/who-owns-ai-video">who owns an AI video</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="The rules" title="US and Canadian rules that shape a drug or health ad">
        <p>
          <strong>United States, prescription drugs on TV.</strong> Under{' '}
          <a href={CFR}>21 CFR 202.1(e)(1)(ii)</a>, a consumer TV or radio ad for a prescription drug must present the
          major statement of side effects and contraindications in a &ldquo;clear, conspicuous, and neutral&rdquo; way:
          consumer-friendly language, audio at least as understandable as the rest of the ad, on TV the text on screen at
          the same time as the audio, readable type, and no audio or visual elements likely to interfere with it. For an
          AI film, that rules out busy generated motion behind the major statement.
        </p>
        <p>
          <strong>Canada, prescription drugs.</strong>{' '}
          <a href={CANADA_RX}>Section C.01.044 of the Food and Drug Regulations</a> limits prescription drug advertising
          to the general public to the brand name, proper name, common name, price and quantity. Advertising for health
          products aimed at health professionals is reviewed and precleared by PAAB, and PAAB and Ad Standards give
          advisory opinions on consumer messages (<a href={HC_ADS}>Health Canada</a>, page modified January 2026).
        </p>
        <p>
          <strong>Pharmacies, labs and clinics</strong> advertising their own services answer to other regulators, such
          as US state boards of pharmacy and the colleges that regulate health professions in Canada. Ask yours. Which
          rules reach a pharmacy&apos;s own ad, and the Washington, DC pharmacy that apologized for its AI imagery in 2026,
          are on <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>. What a pharmacy commercial costs
          to make, with a recent pharmacy film&apos;s price, is on{' '}
          <Link href="/guides/pharmaceutical-commercial-cost#pharmacy">pharmacy advertising costs</Link>.
        </p>
        <p>
          All sources checked September 2026. This is not legal or regulatory advice. Your MLR team and counsel decide
          what your film can say and show, and {studio} does not certify any ad as compliant.
        </p>
        <p>
          The page for pharmacy owners and pharmacy marketing leads is <Link href="/pharmacy-commercial-production">pharmacy commercial production</Link>.
        </p>
      </GuideSection>

      <GuideSection id="fda-rules" eyebrow="ISI and fair balance" title="FDA rules for prescription drug TV and video ads" alt>
        <p>
          A consumer TV ad that names a prescription drug and what it treats must carry a major statement of its main
          side effects and contraindications, spoken and shown as on-screen text at the same time, readable, and with no
          sound or picture likely to interfere with it (<a href={CCN_RULE}>88 FR 80958</a>, compliance date November 20,
          2024), plus a fair balance of benefit and risk across the whole ad (21 CFR 202.1(e)(5)). FDA&apos;s{' '}
          <a href={RISK_GUIDANCE}>2009 draft guidance on presenting risk information</a> names &ldquo;busy scenes,
          frequent scene changes, moving camera angles&rdquo; as things that can pull attention from it. Each of the five
          conditions, adequate provision, reminder ads and the ISI in every cutdown are explained on{' '}
          <Link href="/guides/isi-pharma-video-ads">ISI in pharma video ads</Link>.
        </p>
        <p>
          FDA enforces the distraction standard. On September 9, 2025 it announced about 100 cease-and-desist letters
          and thousands of letters warning drug companies to remove misleading ads (<a href={FDA_SEPT}>FDA</a>), and posted untitled letters over TV
          ads, among them one about Linzess that cited &ldquo;frequent scene changes and compelling and attention-grabbing
          visuals&rdquo; (<a href={LINZESS}>letter</a>). A February 2026 letter about Vonjo cited attention-grabbing
          visuals, frequent scene changes and background music (<a href={VONJO}>letter</a>). FDA&apos;s{' '}
          <a href={AGENDA}>regulatory agenda</a> also lists a proposed rule, planned for December 2026, to require the
          full risk information inside every broadcast ad.
        </p>
        <p>
          In a {studio} film, the shots under the major statement are chosen to sit still, the ISI is typeset from approved
          copy, and the edit leaves room for a risk section that may get longer. Which drug brands have already run AI-made
          ads, and why they used animals instead of patients, is on{' '}
          <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="The weak points" title={`What breaks in AI medical imagery, and how ${studio} fixes it`}>
        <GuideTable
          caption={`Where generated footage fails in pharma and medical work. Faces, hands and the product get the most generation passes in the ${studio} pipeline, and every science shot is checked against your references.`}
          head={['Problem', 'Why it matters here', `How ${studio} fixes it`]}
          rows={[
            ['Anatomy and cells', 'An extra organ or a wrong cell shape is a scientific error on screen', 'Your medical reviewer checks every science shot against your reference images; a wrong shot is regenerated, or the scene is rewritten so it does not depend on exact structure'],
            ['Pills, packs and devices', 'A tablet or pen that is almost right is the wrong product', 'The real tablet, pack or device is set in the edit from your product files'],
            ['Claims, ISI and on-screen text', 'Warped words in a safety statement are unreviewable', 'Every word is typeset in the edit from approved copy'],
            ['People who look like patients or clinicians', 'Viewers may take them for real people giving real testimony', 'Labels agreed with MLR at the brief; no generated person is scripted as a real patient'],
            ['Continuity between shots', 'A lab coat, room or light that changes reads as careless', 'The look is locked in boards, the shots are graded together, and what drifts is regenerated'],
          ]}
        />
      </GuideSection>

      <GuideFit
        title={`Why pharma and healthcare marketers hire ${studio}`}
        hire={[
          'A pharma or biotech brand manager with an MLR calendar and no budget for a shoot.',
          'A pharmacy group or clinic that needs a consumer ad or company film without a shoot in its stores.',
          'A lab or diagnostics company that needs to show its science at a scale no camera reaches.',
          'A biotech founder or comms lead who needs an investor or platform film before the next raise or conference.',
          'A medical company that needs an about-us or recruiting film told with generated people, places and products.',
        ]}
        get={[
          'Every claim, the ISI and the fair-balance text typeset in the edit from copy your MLR team approved, never drawn by the generator.',
          'Boards and a shot list your reviewers see before a frame is generated.',
          'Calm shots under the major statement, and your real logo, pack or device set in the edit from your files.',
          'Science shots checked against your references, and regenerated or cut when they read wrong.',
          'The cutdowns and aspect ratios each channel needs, cut from the same film.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/guides/ai-pharma-commercials', title: 'AI pharma commercials', note: 'Breztri, Descovy, and whether the Saphnelo, Icotyde and Peak Blue Rx ads are AI.' },
          { href: '/guides/pharmaceutical-commercial-cost', title: 'Pharmaceutical commercial cost', note: 'What MLR rounds, the major statement and channel versions add to a drug ad, and what airtime costs.' },
          { href: '/ai-commercial-production', title: 'AI commercial production', note: 'How a 15 to 60 second AI ad gets made, and what breaks.' },
          { href: '/ai-brand-film-agency', title: 'AI brand film production', note: `What a brand film is, and how ${studio} makes one.` },
          { href: '/guides/ai-medical-animation', title: 'Medical animation cost', note: 'What medical animation costs a minute, and which science shots AI can show.' },
          { href: '/how-we-make-an-ai-brand-film', title: 'How we make an AI brand film', note: 'The pipeline, stage by stage.' },
        ]}
      />

      <GuideCta
        title="Send the brief and your review process"
        body={`Tell us the product or service, the audience (consumers or health professionals), the markets, and how many MLR rounds to plan for. ${studio} comes back with a creative brief and a quote.`}
      />
    </Guide>
  )
}
