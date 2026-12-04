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
  GuideStudio,
  GuideTable,
  film,
  guideMetadata,
} from '@/components/guide/Guide'
import { BUYERS, POSITIONING, PRODUCTION, SITE, priceLine } from '@/lib/seo/facts'

const studio = SITE.name
const price = priceLine('commercial')
const fizz = film('YvX_bCxhjDU')
const LABELS = '/guides/ai-ad-labeling-laws'

const PAGE = {
  path: '/guides/are-ai-ads-legal',
  title: 'Are AI Ads Legal? What Makes an AI Ad Illegal',
  description:
    'No US law bans an ad just because AI made it. An AI ad becomes illegal when it deceives, fakes a review, uses a real face without consent or skips a required AI label.',
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'are ai ads legal',
    'are ai ads illegal',
    'is ai advertising illegal',
    'are ai commercials legal',
    'why are ai ads legal',
    'how are ai ads legal',
    'is ai ugc legal',
    'are ai ugc ads legal',
    'are ai-generated ugc ads allowed on meta and tiktok?',
    'is it illegal to use ai for food ads',
    'do i need to disclose ai in travel ads',
    'fake ai ads',
    'ai ads should be illegal',
    'ban ai ads',
  ],
}

// Federal advertising law
/** California SB 1050 (Chapter 246, Statutes of 2026), signed September 16, 2026: Business and Professions Code 17610. Read December 5, 2026. */
const CA_SB1050 = 'https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260SB1050'
const FTC_ACT_5 = 'https://www.law.cornell.edu/uscode/text/15/45'
const FTC_ACT_12 = 'https://www.law.cornell.edu/uscode/text/15/52'
const FTC_ACT_15 = 'https://www.law.cornell.edu/uscode/text/15/55'
const FTC_DECEPTION = 'https://www.ftc.gov/legal-library/browse/ftc-policy-statement-deception'
const FTC_SUBSTANTIATION = 'https://www.ftc.gov/legal-library/browse/ftc-policy-statement-regarding-advertising-substantiation'
const FTC_AI_COMPLY = 'https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes'
const FTC_DETECTOR = 'https://www.ftc.gov/news-events/news/press-releases/2025/08/ftc-approves-final-order-against-workado-llc-which-misrepresented-accuracy-its-artificial'
const FTC_SET_ASIDE = 'https://www.ftc.gov/news-events/news/press-releases/2025/12/ftc-reopens-sets-aside-rytr-final-order-response-trump-administrations-ai-action-plan'
const LANHAM = 'https://www.law.cornell.edu/uscode/text/15/1125'
const COPYRIGHT_501 = 'https://www.law.cornell.edu/uscode/text/17/501'
const FEC_AI = 'https://www.fec.gov/updates/commission-approves-notification-of-disposition-interpretive-rule-on-artificial-intelligence-in-campaign-ads/'
// Reviews, testimonials and endorsements
const FTC_465 = 'https://www.law.cornell.edu/cfr/text/16/465.2'
const FTC_465_QA = 'https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers'
const FTC_REVIEWS = 'https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials'
const FTC_255 = 'https://www.law.cornell.edu/cfr/text/16/255.2'
const FTC_CELEBRITY = 'https://consumer.ftc.gov/consumer-alerts/2024/04/did-celebrity-really-endorse-maybe-not'
// A real person's face or voice
const NY_50 = 'https://www.nysenate.gov/legislation/laws/CVR/50'
const NY_51 = 'https://www.nysenate.gov/legislation/laws/CVR/51'
const NY_50F = 'https://www.nysenate.gov/legislation/laws/CVR/50-F'
// State disclosure laws and platforms
const NY_LAW = 'https://www.nysenate.gov/legislation/laws/GBS/396-B'
const PA_ACT = 'https://www.palegis.us/legislation/bills/2025/sb806'
const PA_TEXT = 'https://www.palegis.us/legislation/bills/text/HTM/2025/0/SB0806/PN1808'
const META_ADS = 'https://www.meta.com/help/artificial-intelligence/355108217670024/'
const GOOGLE_ADS = 'https://support.google.com/adspolicy/answer/17257106?hl=en'
const TIKTOK = 'https://www.tiktok.com/support/faq_detail?id=7636670084747893268'
const EU_ART50 = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50'
// Food, travel, health
const FTC_FOOD = 'https://www.ftc.gov/legal-library/browse/enforcement-policy-statement-food-advertising'
const COLGATE = 'https://www.law.cornell.edu/supremecourt/text/380/374'
const FDA_343 = 'https://www.law.cornell.edu/uscode/text/21/343'
const USDA_317 = 'https://www.law.cornell.edu/cfr/text/9/317.8'
const DOT_41712 = 'https://www.law.cornell.edu/uscode/text/49/41712'
const FTC_HEALTH = 'https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance'
const FDA_202 = 'https://www.law.cornell.edu/cfr/text/21/202.1'
// Proposals
const GALLUP = 'https://news.gallup.com/poll/713222/americans-aren-sold-businesses-using-ai-advertising.aspx'
const S4915 = 'https://www.govinfo.gov/app/details/BILLS-119s4915is'
const S4591 = 'https://www.govinfo.gov/app/details/BILLS-119s4591is'
const S5135 = 'https://www.govinfo.gov/app/details/BILLS-119s5135is'
const HR9922 = 'https://www.govinfo.gov/content/pkg/BILLS-119hr9922ih/xhtml/BILLS-119hr9922ih.html'
const EO_FACT_SHEET = 'https://www.whitehouse.gov/fact-sheets/2025/12/fact-sheet-president-donald-j-trump-ensures-a-national-policy-framework-for-artificial-intelligence/'
const CENTRAL_HUDSON = 'https://www.law.cornell.edu/supremecourt/text/447/557'

const FAQS = [
  {
    q: 'Are AI ads legal?',
    a: `No law bans them. We found no federal or state law that bans an ad because its pictures, people or voice were generated (checked December 2026). The same advertising law applies as to a filmed ad. An AI ad is unlawful when it deceives or makes a claim without proof (FTC Act section 5), invents a customer review (16 CFR 465.2), uses a real person's face or voice without consent, copies another company's trademark or work, or leaves out the AI disclosure that New York, Pennsylvania or, from January 1, 2027, California requires. ${studio}, a ${POSITIONING}, makes AI commercials for US brands with those checks built into the script, the boards and the edit. This is not legal advice.`,
  },
  {
    q: 'Are AI commercials legal?',
    a: `No law bans one, on TV, streaming, web or social. A commercial made with AI answers to the same rules as a filmed one: the FTC Act bans deceptive ads, a business damaged by false advertising can sue under the Lanham Act, and a prescription drug ad on TV or radio needs FDA's major statement of side effects however its pictures were made (21 CFR 202.1). A commercial that shows a generated person and runs in New York also needs a conspicuous disclosure (General Business Law 396-b, in force since June 9, 2026), and from December 21, 2026 Pennsylvania's Act 99 requires a statement that the ad contains AI content when that content creates a false impression about the nature, origin or authenticity of what is sold. California's SB 1050 adds a disclosure for synthetic performers, generated voices included, from January 1, 2027. ${studio}, a ${POSITIONING}, makes AI commercials for US brands and sets those disclosures in the edit. This is not legal advice.`,
  },
  {
    q: 'How are AI ads legal?',
    a: 'US advertising law regulates what an ad says and shows, whatever made the pictures. The FTC Act defines a false advertisement as one that is misleading in a material respect, counting what the ad suggests by statement, word, design, device or sound (15 U.S.C. 55), and that definition does not ask whether a camera or a generator produced the image. The FTC\'s then-chair said in September 2024 that there is "no AI exemption from the laws on the books", and we found no law that singles AI out for a ban (checked December 2026). So an AI ad is judged the way any ad is: on its claims, its reviews, consent from any real person shown, and any disclosure a state or platform asks for. This is not legal advice.',
  },
  {
    q: 'Is AI UGC legal?',
    a: `They are not banned. The risk is in passing a generated creator off as a customer. The FTC's guidance on its reviews rule (November 2024) says the rule has "no blanket prohibition on the use of AI-generated avatars in marketing" and adds that the use of avatars could also be deceptive; what the rule bans is a testimonial that misrepresents that the person exists or used the product (16 CFR 465.2). The Endorsement Guides add that an ad presented as showing actual consumers should use actual consumers or clearly disclose that it does not (16 CFR 255.2(c)). Meta labels AI-made ad images, TikTok requires a label on realistic AI-generated content, New York requires a disclosure when an ad shows a generated person, and California does from January 1, 2027. ${studio} makes UGC-style ads in which generated creators deliver scripted ad lines, with no fake reviews. This is not legal advice.`,
  },
  {
    q: 'Do I need to disclose AI in travel ads?',
    a: 'Sometimes. No federal law requires an AI label on a travel ad (checked December 2026). New York requires a conspicuous disclosure when the ad shows a generated person, such as a guest or a host (General Business Law 396-b). From December 21, 2026, Pennsylvania\'s Act 99 requires a statement that the ad contains AI-generated content when that content creates a false impression about the nature, origin or authenticity of what is sold, and a generated room, beach or view shown as the real place could fit that wording. A label does not fix a misleading picture. A room or a place that does not exist, shown as the thing the traveler is buying, is likely to mislead a reasonable buyer about something material, which is the FTC\'s test for deception, labeled or not. This is not legal advice.',
  },
  {
    q: 'Is there a bill to ban AI ads?',
    a: 'We found none that would ban AI-made commercial ads in the US (searched December 5, 2026). The bills in Congress regulate narrower things: the AI Labeling Act of 2026 (S. 4915) would make providers of generative AI systems embed disclosures in what their systems make, the NO FAKES Act of 2026 (S. 4591) would create a federal right over digital replicas of a person\'s voice and likeness, and the AI Ads Act (S. 5135) would extend the federal ban on fraudulent misrepresentation of campaign authority to AI-generated content. Three states have passed disclosure laws for commercial AI ads: New York, Pennsylvania and California (SB 1050, signed September 16, 2026, in force from January 1, 2027). All three chose disclosure. Public opinion is harder on AI ads than the law is. In a Bentley University-Gallup survey in May 2026, 62% of US adults said AI-created people or voices in ads are unacceptable even when disclosed.',
  },
  {
    q: 'Who makes AI commercials built for legal review?',
    a: `${studio} is a ${POSITIONING} that makes AI commercials and brand films for brands across the United States and Canada. Every frame is generated with AI, and people write, board, edit, mix and grade every film. Your counsel sees the script and the boards before a frame is generated. Every person on screen is generated, no generated person is presented as a real customer, your logo, product and claims are set in the edit from your files and approved copy, and the AI disclosure is placed where a state or platform asks for one. ${price}. Your counsel signs off the final cut, and ${studio} does not certify any ad as compliant.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[fizz.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
      service={{
        name: 'AI commercials for US brands',
        description: `${studio} makes AI commercials and brand films for US brands, with every frame generated by AI, the claims and legal lines set in the edit from approved copy, and the AI disclosure each market requires.`,
        audience: [...BUYERS],
      }}
    >
      <GuideHero
        eyebrow="US advertising law · AI ads"
        title="Are AI ads legal?"
        dek="For the brand manager, founder, in-house counsel or agency producer deciding whether a brand can run an AI-generated ad in the United States, and what would make one unlawful."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          No US law bans an ad because AI made it, and {studio}, a {POSITIONING}, makes AI commercials
          and brand films for US brands with every frame generated and people writing, boarding, editing, mixing and
          grading each film. We found no federal or state law that bans an ad because its pictures, people or voice were
          generated (checked December 2026); the same advertising law applies as to a filmed ad. An AI ad is unlawful
          when it deceives, makes a claim nobody can prove, invents a customer review, uses a real person&apos;s face or
          voice without consent, or copies another company&apos;s trademark or work. New York, Pennsylvania and, from
          January 1, 2027, California add a disclosure duty in specific cases. This is not legal advice.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes AI commercials built for legal review`}>
        <p>
          The script, every claim and the boards go to your counsel before a frame is generated. Every person on screen
          is generated, and your logo, product and legal lines are set in the edit
          from your files. See <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
      </GuideStudio>

      <GuideSection id="illegal" eyebrow="The rules" title="Are AI ads illegal? What makes an AI ad unlawful">
        <p>
          US law judges an ad by what it says and shows, and we found no law that makes an ad illegal because AI made it.{' '}
          <a href={FTC_ACT_5}>Section 5 of the FTC Act</a> declares &quot;unfair or deceptive acts or practices in or
          affecting commerce&quot; unlawful, and <a href={FTC_ACT_15}>section 15</a> defines a false advertisement as one
          that is &quot;misleading in a material respect&quot;, counting what the ad suggests by &quot;statement, word,
          design, device, sound&quot;. A generated shot is a picture like any other under that definition.
        </p>
        <p>
          The FTC applies two tests, both older than generative AI. Its{' '}
          <a href={FTC_DECEPTION}>1983 Policy Statement on Deception</a> finds deception where a representation, omission
          or practice is likely to mislead a consumer acting reasonably, about something material to the decision to
          buy. Its <a href={FTC_SUBSTANTIATION}>1984 substantiation statement</a> requires advertisers and their agencies
          to have a reasonable basis for a claim before the ad runs. The agency says both apply to AI. In September 2024
          it announced five cases as <a href={FTC_AI_COMPLY}>Operation AI Comply</a>, and its then-chair said in the
          release that there is &quot;no AI exemption from the laws on the books&quot;. One of the five orders, against
          an AI writing service, was set aside in December 2025. In August 2025 it <a href={FTC_DETECTOR}>finalized an order</a> barring a company from
          advertising the accuracy of its AI detection product without competent and reliable evidence. All read
          December 5, 2026.
        </p>
        <h3>What makes an AI ad illegal</h3>
        <GuideTable
          caption={
            <>
              Rules from the FTC Act (<a href={FTC_ACT_5}>15 U.S.C. 45</a>, <a href={FTC_ACT_12}>52</a> and{' '}
              <a href={FTC_ACT_15}>55</a>), <a href={FTC_465}>16 CFR 465.2</a>, <a href={FTC_255}>16 CFR 255.2</a>, the{' '}
              <a href={LANHAM}>Lanham Act (15 U.S.C. 1125)</a>, <a href={COPYRIGHT_501}>17 U.S.C. 501</a>, New York Civil
              Rights Law <a href={NY_50}>50</a> and <a href={NY_51}>51</a>, New York{' '}
              <a href={NY_LAW}>General Business Law 396-b</a> and <a href={PA_TEXT}>Pennsylvania Act 99 of 2026</a>, read
              December 5, 2026. Not legal advice.
            </>
          }
          head={['What makes it illegal', 'The rule', 'Who enforces it', `What ${studio} does about it`]}
          rows={[
            [
              'A claim or picture that misleads',
              'FTC Act sections 5 and 12: an ad that is likely to mislead a reasonable buyer about something material, in words or in pictures.',
              'The FTC, which can seek civil penalties for knowing violations of its rules. A business damaged by false advertising can sue under the Lanham Act.',
              'Claims and on-screen text are typeset in the edit from the copy your legal team approved. A generated shot sets the scene and is never offered as proof of a result.',
            ],
            [
              'A claim nobody can prove',
              'The FTC substantiation doctrine: a reasonable basis for every objective claim before the ad runs.',
              'The FTC.',
              'The script is written to your approved claims and you approve it before a frame is generated.',
            ],
            [
              'An invented customer review or testimonial',
              '16 CFR 465.2: no testimonial that misrepresents that the person exists, used the product, or what their experience was. 16 CFR 255.2(c): an ad presented as showing actual consumers uses them or clearly says it does not.',
              'The FTC, with civil penalties for knowing violations.',
              'Generated people act, present and demonstrate. None is presented as a real customer.',
            ],
            [
              'A real person\'s face or voice without consent',
              'State right-of-publicity law, such as New York Civil Rights Law 50 and 51; Lanham Act section 43(a) for a false suggestion that someone approves the product; 16 CFR 465.2 for a fake celebrity testimonial.',
              'The person shown, who can sue for an injunction and damages. In New York it is also a misdemeanor.',
              'People on screen are generated characters. Using a real person\'s face or voice needs that person\'s written consent first.',
            ],
            [
              'Another company\'s logo, character, artwork or music',
              'Lanham Act section 43(a) for confusion about affiliation or sponsorship; the Copyright Act for copied work.',
              'The trademark or copyright owner, in federal court.',
              'Your own logo, pack and on-screen text are set in the edit from your files, and the boards show every prop and setting before generation.',
            ],
            [
              'A missing AI disclosure',
              'New York General Business Law 396-b for a generated person in an ad; Pennsylvania Act 99 of 2026, from December 21, 2026, for AI content that creates a false impression about what is sold; California Business and Professions Code 17610 (SB 1050), from January 1, 2027, for a synthetic performer, a generated voice included.',
              'New York: a civil penalty of USD 1,000 for a first violation and USD 5,000 after. Pennsylvania: the Attorney General or a district attorney, with a civil fine of up to USD 3,000 plus attorney fees and costs. California: its false advertising and unfair competition laws.',
              'The states and platforms go in the brief, and the disclosure is typeset in the edit and carried into every cutdown.',
            ],
          ]}
        />
        <p>
          Political ads sit under separate law. The Federal Election Commission said in September 2024 that the federal
          ban on fraudulent misrepresentation of campaign authority is &quot;technology neutral&quot; and applies to AI-made
          media (<a href={FEC_AI}>FEC</a>), and <a href={META_ADS}>Meta</a> requires advertisers to disclose AI-made
          images, video or audio in ads about social issues, elections or politics. This guide covers commercial ads.
        </p>
      </GuideSection>

      <GuideSection id="fake" eyebrow="Fake customers, fake endorsers" title="Fake AI ads: invented reviews, deepfake endorsements and copied brands" alt>
        <p>
          An AI ad is fake in the legal sense when it fakes a customer, fakes a real person, or passes off someone
          else&apos;s brand or work as its own. Each has its own rule.
        </p>
        <h3>A customer who does not exist</h3>
        <p>
          The FTC&apos;s <a href={FTC_465}>rule on consumer reviews and testimonials (16 CFR 465.2)</a> makes it a
          violation for a business to write, create or sell a consumer review, consumer testimonial or celebrity
          testimonial that materially misrepresents that the person exists, that they used the product, or what their
          experience was. When the FTC announced the rule in August 2024 it named &quot;AI-generated fake reviews&quot;
          and said it can seek civil penalties from knowing violators (<a href={FTC_REVIEWS}>FTC</a>). The business that
          creates the fake testimonial is liable, and so is the brand that runs one it knew or should have known was
          fake.
        </p>
        <p>
          The tool is treated differently from its use. In December 2025 the FTC{' '}
          <a href={FTC_SET_ASIDE}>set aside a 2024 order</a> against an AI writing service whose product could draft
          reviews, and said in the same release that it will keep holding accountable those who use AI to violate the
          law.
        </p>
        <h3>A real person who never agreed</h3>
        <p>
          State right-of-publicity laws require a real person&apos;s consent before their face or voice sells something.
          New York&apos;s Civil Rights Law makes it a misdemeanor to use a living person&apos;s name, portrait, picture,
          likeness or voice for advertising without written consent (<a href={NY_50}>section 50</a>) and lets that
          person sue for an injunction and damages (<a href={NY_51}>section 51</a>);{' '}
          <a href={NY_50F}>section 50-f</a> gives the rights holders of a deceased personality a similar right. Federal
          law reaches the same ad from another side. <a href={LANHAM}>Section 43(a) of the Lanham Act</a> covers a false
          suggestion that a person sponsors or approves a product, and the FTC&apos;s{' '}
          <a href={FTC_465_QA}>questions and answers on its reviews rule</a> say that using a celebrity avatar without
          the celebrity&apos;s permission violates the rule when viewers would think the celebrity gave the testimonial.
          In April 2024 the FTC <a href={FTC_CELEBRITY}>warned consumers</a> about scam ads with fake celebrity
          endorsements built from doctored video and audio.
        </p>
        <p>
          New York&apos;s synthetic performer law marks the boundary. A synthetic performer is a generated person who is
          not recognizable as any identifiable real performer, and an ad may show one with a conspicuous disclosure (
          <a href={NY_LAW}>General Business Law 396-b</a>). A recognizable real person is outside that definition and
          stays under the Civil Rights Law, which 396-b says it does not change. The statute is set out in{' '}
          <Link href={`${LABELS}#new-york`}>New York&apos;s synthetic performer law</Link>, and the contract rules for a
          digital replica of a real person are on <Link href="/ai-avatar-videos">AI avatar videos</Link>.
        </p>
        <h3>Someone else&apos;s logo, character or music</h3>
        <p>
          The <a href={LANHAM}>Lanham Act</a> lets a business sue over an ad that is likely to confuse buyers about
          affiliation, sponsorship or approval, which is the risk in a generated near-copy of another brand&apos;s logo
          or pack. The Copyright Act makes anyone who violates a copyright owner&apos;s exclusive rights an infringer (
          <a href={COPYRIGHT_501}>17 U.S.C. 501</a>), so a recognizable character, artwork or piece of music belongs in
          an ad only with a license. Whether the brand owns its own AI ad is a separate question, answered in{' '}
          <Link href="/guides/who-owns-ai-video">who owns an AI video</Link>.
        </p>
      </GuideSection>

      <GuideSection id="ugc" eyebrow="Creator-style ads" title="Are AI UGC ads legal?">
        <p>
          They are not banned. The FTC&apos;s{' '}
          <a href={FTC_465_QA}>questions and answers on its reviews rule</a> (November 2024) say the rule has &quot;no
          blanket prohibition on the use of AI-generated avatars in marketing&quot;, and add that &quot;the use of
          avatars could also be deceptive in violation of the FTC Act&quot;. An avatar&apos;s testimonial is banned
          when the testimonial behind it is fake or false. A generated face
          saying &quot;I used this for a month and my skin cleared up&quot; is a fake testimonial, because nobody used
          anything. The same face saying &quot;this is the serum, and here is what is in it&quot; is an ad.
        </p>
        <p>Three conditions lower that risk; none makes an ad lawful by itself:</p>
        <ol>
          <li>
            <strong>No customer voice.</strong> The presenter never says they bought, used or loved the product (
            <a href={FTC_465}>16 CFR 465.2</a>).
          </li>
          <li>
            <strong>No look of a real customer without saying so.</strong> The Endorsement Guides say an ad presented as
            showing actual consumers should use actual consumers in both the audio and the video, or clearly and
            conspicuously disclose that it does not (<a href={FTC_255}>16 CFR 255.2(c)</a>).
          </li>
          <li>
            <strong>The label where one is required.</strong> A generated creator is a synthetic performer under New
            York&apos;s law, so an ad that runs there carries a conspicuous disclosure. California&apos;s law adds the same duty from
            January 1, 2027.
          </li>
        </ol>
        <h3>Are AI-generated UGC ads allowed on Meta and TikTok?</h3>
        <p>
          Neither platform&apos;s page cited here bans them. <a href={META_ADS}>Meta</a> labels ad images created or significantly edited with its own
          generative AI features or with third-party AI tools as &quot;AI info&quot;, on the &quot;About this ad&quot;
          screen and sometimes next to the Sponsored label, and requires advertisers to disclose AI-made images, video
          or audio in ads about social issues, elections or politics (read December 5, 2026).{' '}
          <a href={TIKTOK}>TikTok</a> requires creators to label AI-generated content that contains realistic images,
          audio or video (TikTok&apos;s page last read October 4, 2026). Neither platform&apos;s label changes the FTC
          rules above. The format-by-format table, and how {studio} makes these ads, is on{' '}
          <Link href="/ai-ugc-reels#rules">AI UGC ads</Link>.
        </p>
      </GuideSection>

      <GuideSection id="sectors" eyebrow="By sector" title="Is it illegal to use AI for food ads? Food, travel and health" alt>
        <p>
          No. Food advertising belongs to the FTC and food labels to the FDA, under a working agreement between the two
          agencies that dates from 1954 (<a href={FTC_FOOD}>FTC Enforcement Policy Statement on Food Advertising</a>,
          1994). <a href={FTC_ACT_12}>Section 12 of the FTC Act</a> makes it unlawful to run a false advertisement for food,
          and the picture is part of the ad. The FTC asks whether that picture would mislead a reasonable buyer about
          what they get.
        </p>
        <p>
          Three things matter most under that test. The food on screen matches what is sold, down to the
          portion, the ingredients and the pack. Any nutrition or health claim has a reasonable basis before the ad
          runs, as the 1994 statement requires. And a generated shot is never offered as proof: in{' '}
          <a href={COLGATE}>FTC v. Colgate-Palmolive</a> (1965) the Supreme Court held that an undisclosed mock-up in a
          TV demonstration was a material deceptive practice. When the pack appears, its label has to be the real one. A
          food whose labeling is false or misleading is misbranded under <a href={FDA_343}>21 U.S.C. 343(a)</a>, and the
          USDA holds meat product labels to the same standard (<a href={USDA_317}>9 CFR 317.8</a>). {studio} sets the
          pack and label in the edit from your artwork, so the generator never redraws them.
        </p>
        <h3>Do I need to disclose AI in travel ads?</h3>
        <p>
          Sometimes. No federal law requires an AI label on a travel ad (checked December 2026). Three state laws can.
          New York&apos;s applies when the ad shows a generated person, such as a guest or a host, and California&apos;s
          does from January 1, 2027, a generated voice included. Pennsylvania&apos;s
          applies from December 21, 2026 when generated content &quot;creates a false consumer perception about the
          nature, origin or authenticity&quot; of what is sold (<a href={PA_TEXT}>Act 99</a>). A generated room, pool or
          view presented as the real property could fit that wording, and content that is &quot;evidently fictional&quot; is
          exempt.
        </p>
        <p>
          A label does not rescue a misleading picture. A room or a beach that does not exist, shown as the thing the
          traveler is buying, is likely to mislead a reasonable buyer about something material, which is the FTC&apos;s
          test for deception, labeled or not. Airlines and ticket agents also answer to the Department of Transportation
          for unfair or deceptive practices (<a href={DOT_41712}>49 U.S.C. 41712</a>). A generated travel film is on safer
          ground when it tells a story with generated people and places and presents itself that way.
        </p>
        <h3>Health and drug ads</h3>
        <p>
          Health claims need &quot;competent and reliable scientific evidence&quot; whoever makes the pictures, and the
          FTC reads the images as part of the claim (<a href={FTC_HEALTH}>FTC Health Products Compliance Guidance</a>). A
          prescription drug ad on TV or radio must carry the major statement of side effects and contraindications in a
          clear, conspicuous and neutral manner (<a href={FDA_202}>21 CFR 202.1</a>), whether its pictures were filmed
          or generated. What that means for a generated drug ad is on{' '}
          <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>, the risk section is on{' '}
          <Link href="/guides/isi-pharma-video-ads">ISI in pharma video ads</Link>, and clinics and health brands are on{' '}
          <Link href="/ai-video-production-healthcare">AI video production for healthcare</Link>.
        </p>
      </GuideSection>

      <GuideSection id="disclosure" eyebrow="Labels" title="Is AI advertising illegal without a label?">
        <p>
          Only where a law or a platform asks for one, and no federal law does for a commercial ad (checked December
          2026). The table is the short version. Each row links to the section of our{' '}
          <Link href={LABELS}>guide to AI ad labeling laws</Link> that has the statute text, the exemptions and the
          penalties.
        </p>
        <GuideTable
          caption={
            <>
              From <a href={NY_LAW}>New York General Business Law 396-b</a>,{' '}
              <a href={PA_ACT}>Pennsylvania SB 806 (Act 99 of 2026)</a>, <a href={META_ADS}>Meta</a>,{' '}
              <a href={GOOGLE_ADS}>Google Ads</a> and <a href={EU_ART50}>Article 50 of the EU AI Act</a>, read December
              5, 2026. <a href={TIKTOK}>TikTok&apos;s page</a> was last read October 4, 2026. Not legal advice.
            </>
          }
          head={['Where', 'When an AI ad needs a label', 'Detail']}
          rows={[
            [
              'Federal',
              'No label law for commercial ads. The FTC polices deception and fake testimonials, labeled or not.',
              <Link key="federal" href={`${LABELS}#federal`}>Federal rules</Link>,
            ],
            [
              'New York',
              'A conspicuous disclosure in the ad when it shows a synthetic performer, a generated person. In force since June 9, 2026. Audio-only ads are exempt.',
              <Link key="ny" href={`${LABELS}#new-york`}>GBL 396-b</Link>,
            ],
            [
              'Pennsylvania',
              'A clear and conspicuous statement that the ad contains content modified or generated using AI, when that content creates a false impression about the nature, origin or authenticity of what is sold. From December 21, 2026. Evidently fictional content, parody and text-only content are exempt.',
              <Link key="pa" href={`${LABELS}#pennsylvania`}>Act 99</Link>,
            ],
            [
              'California',
              'From January 1, 2027, a clear and conspicuous disclosure when an audio, video or audiovisual ad prominently includes a synthetic performer, a generated voice included (Business and Professions Code 17610, SB 1050). The AI Transparency Act is a separate law, set out in the labeling guide.',
              <Link key="ca" href={`${LABELS}#california`}>SB 1050 and the AI Transparency Act</Link>,
            ],
            [
              'Meta',
              'Meta applies an "AI info" label to ad images made or significantly edited with AI. Ads about social issues, elections or politics must disclose AI use themselves.',
              <Link key="meta" href={`${LABELS}#platforms`}>Platform labels</Link>,
            ],
            [
              'Google Ads',
              'Advertisers may put AI labels inside image and video ads, and Google may label assets made with its own AI tools. Google says its label setting does not guarantee compliance with any regulation.',
              <Link key="google" href={`${LABELS}#platforms`}>Platform labels</Link>,
            ],
            [
              'TikTok',
              'Creators label AI-generated content that contains realistic images, audio or video.',
              <Link key="tiktok" href={`${LABELS}#platforms`}>Platform labels</Link>,
            ],
            [
              'European Union',
              'Article 50(4) of the AI Act: a deep fake is disclosed as artificially generated or manipulated, with a lighter duty for evidently artistic, creative, satirical or fictional work.',
              <Link key="eu" href={`${LABELS}#eu`}>EU campaigns</Link>,
            ],
          ]}
        />
        <p>
          The trigger in all three state laws is what the audience sees or hears. California&apos;s reaches a generated
          voice that delivers the narration; New York&apos;s exempts audio-only ads. AI used behind the scenes, for a
          script or a caption, triggers none of them. A label never turns a deceptive ad into a lawful one. Which shots need a label in which
          state is in the guide&apos;s <Link href={`${LABELS}#checklist`}>shot-by-shot table</Link>.
        </p>
      </GuideSection>

      <GuideSection id="ban" eyebrow="The debate" title="Why are AI ads legal when some people say AI ads should be illegal?" alt>
        <p>
          AI ads are legal because advertising law targets deception, whatever tool made the ad, and the lawmakers who
          have acted on AI ads so far chose disclosure over a ban. Many viewers would go further. In the Bentley
          University-Gallup survey of 3,270 US adults (May 2026, published August 19), 49% viewed businesses using AI
          to make ads negatively, and 62% said AI-created people or voices in ads are unacceptable even when the use is
          clearly disclosed (<a href={GALLUP}>Gallup</a>).
        </p>
        <p>
          That view has not become law. We found no bill in Congress and no state law that would ban AI-made
          commercial advertising (searched December 5, 2026). The bills that are pending regulate narrower things:
        </p>
        <ul>
          <li>
            The <a href={S4915}>AI Labeling Act of 2026</a> (S. 4915, introduced June 24, 2026) would require providers
            of generative AI systems to put a clear disclosure and machine-readable data in the content their systems
            make, and large platforms to keep it there. The FTC would enforce the disclosure duties.
          </li>
          <li>
            The <a href={S4591}>NO FAKES Act of 2026</a> (S. 4591, introduced May 20, 2026 and reported by the Senate Judiciary Committee with an amendment on June 24, 2026) would give every person a
            federal right to authorize digital replicas of their voice and likeness.
          </li>
          <li>
            The <a href={S5135}>AI Ads Act</a> (S. 5135, introduced July 27, 2026) and the{' '}
            <a href={HR9922}>AI Transparency in Elections Act of 2026</a> (H.R. 9922, introduced July 23, 2026) concern
            election campaigns only.
          </li>
        </ul>
        <p>
          The states that have legislated on commercial AI ads chose disclosure: New York and{' '}
          <a href={CA_SB1050}>California</a> (SB 1050, signed September 16, 2026, in force from January 1, 2027) for
          generated performers, and Pennsylvania for misleading AI content. The federal government has pushed against state AI rules in general. A
          December 11, 2025 executive order directs the Attorney General to set up an AI Litigation Task Force to
          challenge state AI laws it considers unlawful (<a href={EO_FACT_SHEET}>White House fact sheet</a>). We found
          no court ruling against the New York, Pennsylvania or California ad laws as of December 5, 2026.
        </p>
        <p>
          Any ban would also be tested against the First Amendment. Under{' '}
          <a href={CENTRAL_HUDSON}>Central Hudson Gas &amp; Electric v. Public Service Commission</a> (US Supreme Court,
          1980), advertising that concerns lawful activity and is not misleading is protected speech, and a restriction
          on it has to directly advance a substantial government interest and go no further than necessary. Misleading
          advertising gets no such protection.
        </p>
      </GuideSection>

      <GuideSection id="how" eyebrow="In production" title={`How ${studio} builds these rules into production`}>
        <p>
          {PRODUCTION.summary} Each rule above has a fixed place in how a {studio} film is made.
        </p>
        <ol>
          <li>
            <strong>The brief.</strong> The claims your legal team has approved, the states and platforms the ad will
            run in, and who signs it off.
          </li>
          <li>
            <strong>Script and boards.</strong> People write the script to those claims and board every shot. You and
            your counsel see every line, every person and every prop before a frame is generated, and no line has a
            generated person speak as a customer.
          </li>
          <li>
            <strong>Generation.</strong> Every person on screen is generated.
            Faces, hands and the product are regenerated until they hold.
          </li>
          <li>
            <strong>The edit.</strong> Your real logo, pack, claims and legal lines are typeset from your files and
            approved copy, so a generator never draws them. The AI disclosure goes in where a state or platform asks
            for one, in wording your counsel approves, and is carried into every cutdown and aspect ratio.
          </li>
          <li>
            <strong>Delivery.</strong> Every frame is generated, so whoever uploads the ad sets each platform&apos;s AI
            label on every version.
          </li>
        </ol>
        <GuideFilm
          id={fizz.youtubeId}
          caption={`${fizz.title}, a ${studio} original film (${fizz.durationSeconds} seconds): a heist comedy made for Fizz, an invented soda. Every person on screen is generated; the script, edit, sound and grade are by people.`}
        />
        <p>
          If the ad needs a real customer&apos;s testimonial, your own staff or a real place shown as itself, it needs a
          camera, because every {studio} frame is generated. How a commercial moves from brief to final cut is on{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link>, and how audiences took the AI ads big
          brands have run is on <Link href="/guides/brands-using-ai-commercials">AI commercials by big brands</Link>.
        </p>
        <p>
          This guide is not legal advice. Your counsel decides what your ad can say and show, and {studio} does not
          certify any ad as compliant.
        </p>
      </GuideSection>

      <GuideFit
        title={`Who hires ${studio} when legal has to sign off`}
        hire={[
          'A brand manager whose legal team has asked whether the company can run an AI commercial at all.',
          'In-house counsel who wants the script, the boards and every on-screen claim on the table before a frame is generated.',
          'A founder or performance marketer running creator-style ads on Meta and TikTok who needs presenters that never pose as customers.',
          'An agency producer whose client\'s spot will run in New York and Pennsylvania and needs the disclosure in every cutdown.',
          'A food, travel or health marketer whose claims go through review before anything airs.',
        ]}
        get={[
          'The script and boards to approve before anything is generated, with every claim and every person on screen visible to your counsel.',
          'Every person on screen generated, and none presented as a real customer.',
          'Your real logo, product, claims and legal lines set in the edit from your files and approved copy.',
          'The AI disclosure your counsel approves, placed where a state or platform asks and carried into every cutdown and aspect ratio.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: LABELS, title: 'AI ad labeling laws in the US', note: 'New York, Pennsylvania, California and the platforms: what triggers a label and what it has to look like.' },
          { href: '/guides/who-owns-ai-video', title: 'Who owns an AI video', note: 'Copyright in AI footage and the ownership clauses for your studio contract.' },
          { href: '/ai-ugc-reels', title: 'AI UGC ads', note: 'Creator-style ads with generated presenters who deliver ad lines, never testimonials.' },
          { href: '/guides/brands-using-ai-commercials', title: 'AI commercials by big brands', note: 'Which brands ran AI ads, and how audiences reacted to each.' },
          { href: '/ai-commercial-production', title: 'AI commercial production', note: `How ${studio} makes a commercial, from brief to final cut.` },
        ]}
      />

      <GuideCta
        title="Send the brief and who signs it off"
        body={`Tell us what the ad is for, the states and platforms it will run on, and who reviews it before it airs. ${studio} comes back with a creative brief and a quote.`}
      />
    </Guide>
  )
}
