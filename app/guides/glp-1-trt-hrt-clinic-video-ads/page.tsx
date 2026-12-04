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
import { POSITIONING, PRODUCTION, SITE, priceLine } from '@/lib/seo/facts'

const PAGE = {
  path: '/guides/glp-1-trt-hrt-clinic-video-ads',
  title: 'GLP-1, TRT and HRT Clinic Video Ads: The Rules',
  description:
    'What a GLP-1, TRT or HRT clinic video ad may say and show under FDA, DEA, FTC, Meta and Google rules, shot by shot, and how Ruminate X makes one with AI.',
  published: '2026-12-05',
  updated: '2026-12-05',
  keywords: [
    'ai video generation for healthcare ads trt hrt glp-1 clinics',
    'glp-1 clinic video ads',
    'glp-1 marketing rules',
    'compounded glp-1 advertising',
    'glp-1 weight loss ad rules by platform',
    'trt clinic advertising',
    'google ads for trt',
    'google ads for hormone therapy clinics',
    'telehealth advertising rules',
  ],
}

// FDA: compounded drugs and prescription drug ads
const FDA_TELEHEALTH_RULES = 'https://www.fda.gov/drugs/human-drug-compounding/fda-telehealth-companies-what-know-when-promoting-compounded-drugs'
const FDA_FEB_2026 = 'https://www.fda.gov/news-events/press-announcements/fda-intends-take-action-against-non-fda-approved-glp-1-drugs'
const FDA_TELEHEALTH_LETTERS = 'https://www.fda.gov/news-events/press-announcements/fda-warns-30-telehealth-companies-against-illegal-marketing-compounded-glp-1s'
const FDA_LETTER = 'https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/medvi-llc-dba-medvi-721455-02202026'
const CFR_202 = 'https://www.law.cornell.edu/cfr/text/21/202.1'
// DEA: testosterone and telemedicine prescribing
const CFR_1308 = 'https://www.law.cornell.edu/cfr/text/21/1308.13'
const DEA_SCHEDULES = 'https://www.deadiversion.usdoj.gov/schedules/schedules.html'
const DEA_EXTENSION = 'https://www.govinfo.gov/content/pkg/FR-2025-12-31/html/2025-24123.htm'
const DEA_FINAL_RULE = 'https://www.govinfo.gov/content/pkg/FR-2026-12-02/html/2026-24421.htm'
const USC_843 = 'https://www.law.cornell.edu/uscode/text/21/843'
// FDA: testosterone and hormone therapy labels
const FDA_TESTOSTERONE = 'https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/testosterone-information'
const FDA_HRT = 'https://www.fda.gov/news-events/press-announcements/hhs-advances-womens-health-removes-misleading-fda-warnings-hormone-replacement-therapy'
const FDA_MENOPAUSE = 'https://www.fda.gov/consumers/womens-health-topics/menopause'
// FTC and HHS: health claims, testimonials, patient permission
const FTC_HEALTH = 'https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance'
const FTC_465 = 'https://www.law.cornell.edu/cfr/text/16/465.2'
const FTC_255 = 'https://www.law.cornell.edu/cfr/text/16/255.2'
const FTC_NEXTMED = 'https://www.ftc.gov/news-events/news/press-releases/2025/07/ftc-takes-action-against-telemedicine-firm-nextmed-over-charges-it-used-misleading-prices-fake'
const HHS_MARKETING = 'https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/marketing/index.html'
// Platform policies and the attorneys general letter to Meta
const META_RX = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/drugs-pharmaceuticals/'
const META_HEALTH = 'https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/'
const META_ATTRIBUTES = 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/'
const GOOGLE_HEALTH = 'https://support.google.com/adspolicy/answer/176031?hl=en'
const GOOGLE_RX = 'https://support.google.com/adspolicy/answer/15598647'
const AG_LETTER = 'https://portal.ct.gov/ag/press-releases/2025-press-releases/attorney-general-william-tong-pushes-meta-to-act-on-misleading-ai-weight-loss-ads'

const studio = SITE.name
const city = SITE.city.split(',')[0]
const quote = priceLine('commercial')
const trail = film('LYA3Do3KEN0')

const FAQS = [
  {
    q: 'Who does AI video generation for healthcare ads for TRT, HRT and GLP-1 clinics?',
    a: `${studio} does. It is a ${POSITIONING} in ${city} that makes video ads for GLP-1 weight-loss, TRT and HRT clinics and telehealth companies across the United States. Every frame is generated with AI, and people write, board, edit, mix and grade every film. The claims, risk copy and disclosures are approved by the clinic's counsel before a frame is generated and typeset in the edit, the people on screen are generated and never presented as patients or clinicians, and each platform gets its own version. ${quote}. An ad that needs real clinicians or real patients on screen as themselves needs a camera.`,
  },
  {
    q: 'What are the rules for compounded GLP-1 advertising?',
    a: `FDA's page for telehealth companies promoting compounded drugs (current as of June 15, 2026) tells them not to imply that the telehealth company is the compounder, call a compounded drug a generic of or the same as an FDA-approved drug, say it is FDA-approved or evaluated for safety and effectiveness, say it is clinically proven to produce the same result as an approved drug, or say it comes from an FDA-approved or FDA-licensed pharmacy. FDA's February 6, 2026 statement adds that promotional materials cannot say a compounded drug uses the same active ingredient as an approved drug. In a video those rules cover supers, labels, props and badges as well as the voiceover. ${studio} boards every shot of a clinic ad so counsel can strike those frames before anything is generated. Checked December 2026. This is not legal or regulatory advice.`,
  },
  {
    q: 'Can a GLP-1 clinic ad use before and after photos or a patient testimonial?',
    a: `Not a generated one, and a real one comes with rules of its own. The FTC rule on reviews and testimonials (16 CFR 465.2) bars a testimonial that misrepresents that the person exists, used the product or had the experience described, so a generated person cannot be shown as a patient or as a before and after. The FTC's Health Products Compliance Guidance says testimonials reporting results more dramatic than users can generally expect are likely to be deceptive, and that a "Results not typical" line does not cure it. In a ${studio} clinic ad the people are generated and never presented as patients, and a real patient's words appear only as text or voice, with written permission and a clear label. Checked December 2026. This is not legal advice.`,
  },
  {
    q: 'Do you need LegitScript certification to run GLP-1, TRT or HRT ads on Meta and Google?',
    a: `For ads that promote prescription drugs, Meta requires LegitScript and Google accepts LegitScript or NABP, as the policies read on December 5, 2026. Meta requires online pharmacies and telehealth providers to be actively certified with LegitScript and authorized by Meta, to target only adults in the United States, Canada or New Zealand, and to include a disclaimer to consult a licensed health professional or obtain a valid prescription. Ads that promote telehealth services generally do not need Meta's written authorization. Google requires its own certification for prescription drug services, and in the United States a telemedicine provider needs LegitScript certification or NABP accreditation first. Certification is the clinic's job and comes before the media buy. ${studio} makes the creative and cuts a version for each platform with the disclosures that platform asks for.`,
  },
  {
    q: 'Why are our clinic ads still getting disapproved when the account is certified?',
    a: `Certification approves the advertiser, and each ad is still reviewed on its own. Meta's ad standards bar ads that assert or imply a viewer's health condition, weight-loss ads that attack a person's appearance or show a close-up of pinched fat, and promises of a specific outcome in a set time without qualifiers. Google restricts prescription drug terms in ads, landing pages and keywords. ${studio} writes and boards clinic ads against those lines before anything is generated, so a hook that would be rejected is caught on paper. Platform review is the platform's decision, and ${studio} does not promise approval. Policies read December 5, 2026.`,
  },
  {
    q: 'Is testosterone a controlled substance, and what does that mean for a TRT clinic ad?',
    a: `Yes. Testosterone is an anabolic steroid in Schedule III of the Controlled Substances Act (21 CFR 1308.13(f)). Two things follow for a TRT ad. Federal law makes it unlawful to knowingly use the internet to advertise the sale of a controlled substance where that sale or dispensing is not authorized by the Act (21 U.S.C. 843(c)(2)(A)). Prescribing by telemedicine without an in-person evaluation rests on DEA rules that change in 2027. The temporary flexibilities run through December 31, 2026, and a DEA final rule published December 2, 2026 and effective January 1, 2027 creates a Telemedicine Prescribing Registration for Schedule III to V drugs. DEA expects to take applications by June 15, 2027, and a temporary authority lets registered practitioners keep prescribing by audio-video telemedicine until the end of August 15, 2027. Any line about online prescribing is approved by counsel against those dates. Checked December 2026. This is not legal advice.`,
  },
  {
    q: 'How much does a video ad for a GLP-1, TRT or HRT clinic cost?',
    a: `${quote}. For a clinic or telehealth ad the price moves with length, the number of scenes, how many platform versions the media plan needs and how many review rounds the clinic's counsel runs. ${studio} is a ${POSITIONING}. Every frame is generated with AI, so the quote has no crew, cast or location in it, and people write, board, edit, mix and grade the film. Media spend and platform certification fees are separate and are the clinic's. Turnaround is set with you at the brief.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={[trail.youtubeId]}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
      service={{
        name: 'AI video ads for GLP-1, TRT and HRT clinics',
        description: `${studio} makes video ads for weight-loss, testosterone and hormone therapy clinics and telehealth companies, with every frame generated by AI, every claim and disclosure typeset in the edit from copy the clinic's counsel approved, and a version for each platform. ${quote}.`,
        audience: ['telehealth companies', 'weight-loss clinics', 'TRT and men\'s health clinics', 'HRT and menopause care clinics', 'agencies that buy media for clinics'],
      }}
    >
      <GuideHero
        eyebrow="Clinic and telehealth ads"
        title="GLP-1, TRT and HRT clinic video ads: what the rules allow, shot by shot"
        dek="For the marketing lead or founder of a US clinic or telehealth company that prescribes GLP-1s, testosterone or hormone therapy, and the agency that buys its ads, when video ads keep getting rejected or draw a regulator's letter."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          {studio} is a {POSITIONING} in {city} that makes video ads for GLP-1 weight-loss, TRT and HRT clinics and
          telehealth companies in the United States. Every frame is generated with AI, the claims, risk copy and
          disclosures are approved by your counsel before a frame exists and typeset in the edit, and the people on
          screen are generated and never presented as patients or as your clinicians. What the ad may say is decided by
          FDA, DEA, the FTC and each platform&apos;s own gate, set out below from the primary sources (checked December
          2026). This page is not legal or regulatory advice.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes video ads for clinics and telehealth companies`}>
        <p>
          The script and every claim go to your counsel first, each shot is boarded before it is generated, and your
          real logo, product and on-screen text are set in the edit from your files. The wider offer for pharma,
          pharmacy, lab and medical companies is on{' '}
          <Link href="/ai-video-production-healthcare#clinics">AI video production for healthcare</Link>.
        </p>
      </GuideStudio>

      <GuideSection id="glp-1-rules" eyebrow="FDA" title="GLP-1 marketing rules: what FDA has told clinics and telehealth companies">
        <p>
          Which FDA rules reach a weight-loss ad depends on what the clinic prescribes. Compounded drugs answer to the
          misbranding sections FDA has been citing in warning letters. For an ad that names an FDA-approved drug and what
          it treats, the reference is the prescription drug advertising rule.
        </p>
        <h3>Compounded GLP-1 advertising</h3>
        <p>
          FDA&apos;s page <a href={FDA_TELEHEALTH_RULES}>for telehealth companies promoting compounded drugs</a> (current
          as of June 15, 2026) tells them not to market compounded GLP-1 drugs with false or misleading claims, and names
          five:
        </p>
        <ol>
          <li>Branding that implies the telehealth company is the compounder.</li>
          <li>Describing a compounded drug as a generic version of, or the same as, an FDA-approved drug.</li>
          <li>Claiming a compounded drug is FDA-approved or has been evaluated for safety and effectiveness.</li>
          <li>Describing it as clinically proven to produce the same result as the approved drug.</li>
          <li>
            Claiming it comes from an FDA-approved or FDA-licensed pharmacy. In FDA&apos;s words, &ldquo;FDA does not
            approve or license any facility.&rdquo;
          </li>
        </ol>
        <p>
          FDA&apos;s <a href={FDA_FEB_2026}>statement of February 6, 2026</a> goes further on two points. Promotional
          materials cannot say compounded drugs &ldquo;use the same active ingredient as the FDA-approved drugs&rdquo; or
          that they are &ldquo;clinically proven to produce results for the patient&rdquo;. On March 3, 2026 FDA
          announced <a href={FDA_TELEHEALTH_LETTERS}>warning letters to 30 telehealth companies</a>.{' '}
          <a href={FDA_LETTER}>A warning letter dated February 20, 2026</a> shows the legal footing. It cites section
          502(bb) of the Federal Food, Drug, and Cosmetic Act, under which &ldquo;a compounded drug is misbranded if its
          advertising or promotion is false or misleading in any particular&rdquo;, and it objects to two &ldquo;same
          active ingredient&rdquo; lines and a pictured label that carried the telehealth company&apos;s own name.
        </p>
        <p>
          In a video those rules reach the pictures. A super that names an approved brand beside your product, a vial
          dressed with your logo as if you made it, a generated pen shaped like a branded one and an FDA badge each make
          one of those claims without a word of voiceover. In a {studio} ad every shot is boarded first, so your counsel
          can strike those frames before anything is generated.
        </p>
        <h3>When the ad names an FDA-approved drug and what it treats</h3>
        <p>
          <a href={CFR_202}>21 CFR 202.1</a> is written for ads issued by a drug&apos;s manufacturer, packer or
          distributor, so whether it binds a clinic&apos;s ad is a question for your counsel. It is also the fullest
          statement of what FDA expects once an ad names a prescription drug and says what it is for:
        </p>
        <ul>
          <li>A true statement, in brief summary, of side effects, contraindications and effectiveness.</li>
          <li>
            In an ad in television format, the major statement of risks, spoken and shown as text at the same time, with
            nothing on screen likely to interfere with it. Each condition is on{' '}
            <Link href="/guides/isi-pharma-video-ads">ISI in pharma video ads</Link>.
          </li>
          <li>
            No suggestion that the drug is better, more effective, safer or useful in a broader range of conditions or
            patients than the evidence shows (202.1(e)(6)(i)).
          </li>
          <li>
            A reminder ad, which names the drug and says nothing about what it is for, skips the brief summary. Other
            than price-only ads, the rule does not permit reminder ads for a drug whose labeling carries a boxed
            warning (202.1(e)(2)(i)).
          </li>
        </ul>
        <p>
          Claims that are not about a named drug, such as how much weight clients lose or how they feel, answer to the
          FTC. Its <a href={FTC_HEALTH}>Health Products Compliance Guidance</a> (December 2022) asks for competent and
          reliable scientific evidence and judges an ad by the &ldquo;net impression&rdquo; of all its elements,
          &ldquo;including the text, product name, and any charts, graphs, and other images&rdquo;. In a film that is
          every shot.
        </p>
      </GuideSection>

      <GuideSection id="trt-hrt" eyebrow="TRT and HRT" title="TRT and HRT clinic advertising: a controlled substance and labels that are changing" alt>
        <h3>Testosterone is a Schedule III controlled substance</h3>
        <p>
          Testosterone is an anabolic steroid listed in Schedule III (<a href={CFR_1308}>21 CFR 1308.13(f)</a>), and
          DEA&apos;s <a href={DEA_SCHEDULES}>list of schedules</a> names anabolic steroids such as Depo-Testosterone
          among its Schedule III examples. Two things follow for a TRT ad that do not apply to a GLP-1 ad.
        </p>
        <p>
          The prescribing behind the ad rests on DEA&apos;s telemedicine rules, and they change this winter. The Ryan
          Haight Act generally requires an in-person medical evaluation before a controlled substance is prescribed.
          Temporary flexibilities have let DEA-registered practitioners prescribe Schedule II to V drugs by telemedicine
          without one, under set conditions, and the <a href={DEA_EXTENSION}>fourth extension</a> runs through December
          31, 2026. DEA&apos;s <a href={DEA_FINAL_RULE}>final rule of December 2, 2026</a> (91 FR 77660) takes effect
          January 1, 2027. It
          creates a Telemedicine Prescribing Registration for Schedule III to V drugs and keeps a temporary prescribing
          authority in place until the end of August 15, 2027.
        </p>
        <p>
          Federal law also makes it unlawful to knowingly use the internet to advertise the sale of a controlled
          substance, or to offer to sell, distribute or dispense one, where that sale or dispensing is not authorized by
          the Controlled Substances Act (<a href={USC_843}>21 U.S.C. 843(c)(2)(A)</a>). A line such as &ldquo;prescribed
          online, no clinic visit&rdquo; therefore depends on how your prescribers are registered on the day the ad runs,
          and whether it can run is your counsel&apos;s call. In a {studio} ad that line is a typeset super, held as
          text in the edit, so it can change in January or August without regenerating a shot.
        </p>
        <h3>What a TRT ad claims follows the label</h3>
        <p>
          FDA&apos;s <a href={FDA_TESTOSTERONE}>testosterone page</a> (current as of June 23, 2026) says testosterone
          products are approved &ldquo;only for use in men who lack or have low testosterone levels in conjunction with an
          associated medical condition&rdquo;. The same page says FDA asked for label updates in June 2026, including
          removal of the limitation of use that said safety and efficacy in men with age-related hypogonadism had not
          been established. The label is moving, so the claims in a TRT ad are checked against the label in force when
          the ad airs. A scene that shows a result, such as a man with new energy at the gym, is a claim your counsel
          signs off like any line of script.
        </p>
        <h3>HRT ads</h3>
        <p>
          The label for menopausal hormone therapy is changing too. On{' '}
          <a href={FDA_HRT}>November 10, 2025</a> HHS and FDA announced that FDA is starting to remove the boxed warnings
          from HRT products for menopause and is working with companies to take out references to risks of
          cardiovascular disease, breast cancer and probable dementia. FDA said it is not seeking to remove the boxed
          warning for endometrial cancer on systemic estrogen-alone products. The risk copy in an HRT ad comes from the
          current label of the product you prescribe, so {studio} typesets it from the text your counsel sends for this
          ad and never carries it over from an older cut.
        </p>
        <p>
          FDA&apos;s <a href={FDA_MENOPAUSE}>menopause page</a> (dated December 14, 2023) says many products sold as
          &ldquo;bioidentical hormones&rdquo; are compounded drugs, &ldquo;which are not FDA-approved&rdquo;, and that
          FDA has no evidence they are safer or more effective than FDA-approved hormone therapy. An ad that calls a
          compounded hormone safer or more effective than the approved product makes the comparison FDA says it has no
          evidence for.
        </p>
      </GuideSection>

      <GuideSection id="platforms" eyebrow="Platforms" title="GLP-1 weight loss ad rules by platform: Meta and Google">
        <p>
          Certification gets the advertiser approved. Each ad is then reviewed on its own, and the same rules apply to a
          TRT or hormone therapy clinic as to a weight-loss one.
        </p>
        <GuideTable
          caption={
            <>
              Paraphrased from Meta&apos;s ad standards on <a href={META_RX}>drugs and pharmaceuticals</a>,{' '}
              <a href={META_HEALTH}>health and wellness</a> and <a href={META_ATTRIBUTES}>personal attributes</a>, and
              Google&apos;s <a href={GOOGLE_HEALTH}>healthcare and medicines</a> and{' '}
              <a href={GOOGLE_RX}>prescription drug services</a> policies, as they read on December 5, 2026. Follow the
              links for the full text. TikTok is left out because its healthcare ad policy was not available to us that
              day, and we quote a platform rule only from the policy page itself. Not legal advice.
            </>
          }
          head={['Policy', 'What it requires', 'What it means for the video']}
          rows={[
            [
              'Meta: prescription drugs',
              'Online pharmacies and telehealth providers must be actively certified with LegitScript and authorized by Meta. Ads may target only people 18 or older in the United States, Canada or New Zealand, in countries where the advertiser is certified, and must include a disclaimer to consult a licensed health professional or obtain a valid prescription.',
              'The disclaimer is typeset into the Meta version from approved copy. Ads that promote telehealth services generally, without promoting a prescription drug, do not need Meta\'s written authorization, so the script settles which track the ad is on.',
            ],
            [
              'Meta: health and wellness',
              'Weight-loss ads must target adults. They may not attack a person\'s appearance, show a close-up of someone pinching fat, or promise a specific outcome in a set time without qualifiers. The change log entry of July 22, 2026 strikes the earlier line that barred side-by-side weight-loss comparisons. Prescription weight-loss products are sent to the prescription drug policy.',
              'Meta\'s wording changed; the FTC rules on before-and-after pictures in the next section did not. No shot lingers on a body part, and no super promises pounds by a date.',
            ],
            [
              'Meta: personal attributes',
              'Ads may not assert or imply that the viewer has a health condition. Meta\'s example of a rejected line is “Do you have diabetes?”',
              'An opening line that asks viewers about their weight, their levels or their symptoms fails here. The hook is written about the service.',
            ],
            [
              'Google Ads: prescription drug services',
              'Services that prescribe, dispense or sell prescription drugs online must be certified by Google. In the United States a telemedicine provider first needs LegitScript certification or NABP accreditation.',
              'Certification is the clinic\'s job and comes before the media buy. Tell us which categories you are certified for, so each version stays inside them.',
            ],
            [
              'Google Ads: drug terms and unapproved substances',
              'Google restricts prescription drug terms in ads, landing pages and keywords. It does not allow products that imply they are as effective as prescription drugs or controlled substances, or hCG promoted for weight loss.',
              'A drug name goes on screen only where your certification allows it. The YouTube cut is made without drug names when it does not.',
            ],
          ]}
        />
        <h3>Google Ads for TRT and hormone therapy clinics</h3>
        <p>
          A TRT or hormone therapy clinic that prescribes online comes under the same two Google rows as a weight-loss
          clinic. Google&apos;s healthcare and medicines policy, as it read on December 5, 2026, has no section of its
          own for testosterone or hormone therapy, so the gates are the prescription drug services certification, the limit on
          drug terms and the unapproved substances rules in the row above.
        </p>
        <h3>AI-generated content in weight-loss ads</h3>
        <p>
          On December 23, 2025 a coalition of 35 attorneys general <a href={AG_LETTER}>asked Meta</a> to enforce its
          policies on weight-loss drug ads and to prohibit weight-loss drug ads that use AI-generated content. Their
          announcement said the ads often use unlabeled AI-generated before-and-after images and spokespeople who do
          not exist, and that others use AI-created law enforcement officers, nurses and pharmacists to back weight-loss
          claims. None of the three Meta policies in the table mentioned AI-generated content on December 5, 2026. {studio} does not make a generated before-and-after, a generated person presented as a patient, or a generated nurse, pharmacist or doctor backing a claim. The label
          rules for AI-generated people in ads, state by state and platform by platform, are on{' '}
          <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws</Link>.
        </p>
      </GuideSection>

      <GuideSection id="before-after" eyebrow="Patients on screen" title="Before-and-after and patient-story ads" alt>
        <p>
          A generated person presented as a real patient is a fake testimonial. The FTC&apos;s rule on consumer reviews
          and testimonials, <a href={FTC_465}>16 CFR 465.2</a>, makes it unlawful to write, create or sell a testimonial
          that materially misrepresents that the person exists, that they used the product or what their experience was.
          A generated face describing its own weight loss has no experience to report, and 16 CFR 465.2 does not say a
          label fixes that. {studio} does not make one.
        </p>
        <p>
          Real results carry rules of their own. The FTC&apos;s Health Products Compliance Guidance says
          &ldquo;Testimonials that report results more dramatic than users can generally expect are likely to be
          deceptive&rdquo;, that a &ldquo;Results not typical&rdquo; line does not cure it, and that consumer experiences
          are &ldquo;never sufficient to substantiate claims about the effects of a health product&rdquo;. The
          Endorsement Guides say an ad that presents people as actual consumers should use actual consumers or clearly
          say they are not (<a href={FTC_255}>16 CFR 255.2(c)</a>).
        </p>
        <p>
          The FTC has brought this kind of case against a GLP-1 telehealth company. Its{' '}
          <a href={FTC_NEXTMED}>July 2025 complaint against NextMed</a> alleged before-and-after photos of people who
          were not customers, testimonials from hired individuals, employees and family members who never used the
          program, and an unsubstantiated claim that members lose 53 pounds on average. The consent order proposed with
          it requires competent and reliable evidence for claims about average or typical results, and a payment of
          $150,000.
        </p>
        <h3>What {studio} makes instead</h3>
        <p>
          {studio} tells the story with generated people who are never presented as patients: a woman booking a consult
          on her phone, a man opening a delivery at his door, a couple out walking. None of them speaks to a result, and
          none is given a name, an age or a number of pounds. Whether a shot of someone using the service needs a
          portrayal or AI label is your counsel&apos;s call.
        </p>
        <p>
          A real patient&apos;s words can still be in the film, as typeset text or as their recorded voice, quoted
          exactly and labelled as a real patient&apos;s words over generated pictures. The permission is the
          clinic&apos;s to collect. HIPAA generally requires a patient&apos;s written authorization before their health
          information is used for marketing (<a href={HHS_MARKETING}>HHS</a>, reviewed December 2, 2026). A result better
          than patients generally get runs with the typical result beside it. The full checklist for a real review in a
          generated film is on <Link href="/ai-testimonial-videos">AI testimonial videos</Link>, and creator-style ads,
          in which a generated presenter delivers scripted ad lines and never a testimonial, are on{' '}
          <Link href="/ai-ugc-reels">AI UGC ads</Link>.
        </p>
        <GuideFilm
          id={trail.youtubeId}
          caption={`${trail.title}, a ${studio} original (${trail.durationSeconds} seconds). ${trail.description} Every frame generated with AI. Shown for the kind of picture a clinic ad can carry: generated people in motion, with no result attached to them.`}
        />
      </GuideSection>

      <GuideSection id="shots" eyebrow="Shot by shot" title="Common clinic ad shots, and what the rules say about each">
        <p>
          These are the shots a clinic brief usually asks for. The middle column is the rule that reaches the shot; the
          last is what {studio} does with it.
        </p>
        <GuideTable
          caption={
            <>
              Rules from the FDA, FTC, HHS and Meta sources linked in the sections above, all checked December 2026. Not
              legal or regulatory advice; your counsel decides what each ad shows.
            </>
          }
          head={['Shot', 'What the rules say', `How ${studio} handles it`]}
          rows={[
            [
              'Weight-loss transformation',
              'A before body beside an after body is a results claim. The FTC\'s guidance calls testimonials with results more dramatic than users generally get likely deceptive, and its NextMed complaint cited before-and-after photos of people who were not customers. A generated transformation shows a result nobody had.',
              'Not made. The film follows a generated person through ordinary days, with no number, timeline or body comparison attached.',
            ],
            [
              'Injection pen or vial close-up',
              'FDA lists branding that implies the telehealth company is the compounder, and any claim that a compounded drug is the same as an approved one. A February 2026 warning letter cited a pictured label carrying the firm\'s name.',
              'The generator never draws the product. Your real pack and its approved label are set in the edit from your files, and no prop is dressed to look like a branded pen.',
            ],
            [
              '“Doctor” to camera',
              'The FTC expects an expert endorser to have the qualifications they are shown with and to have examined the product. A generated person has neither. The attorneys general letter to Meta cited AI-created nurses and pharmacists backing weight-loss claims.',
              'No generated person is dressed or framed as your clinician. Clinical statements run as approved voiceover and typeset text.',
            ],
            [
              'Lab results on screen',
              'The FTC reads charts, graphs and images as part of the claim, so a falling weight curve or a rising hormone level needs the same evidence as the sentence it replaces.',
              'Every figure, chart and range is typeset in the edit from data your counsel approved. No lab report is invented and shown as a patient\'s.',
            ],
            [
              'Lifestyle after treatment',
              'Energy, confidence and romance scenes imply a result. For a named drug, 21 CFR 202.1 bars suggesting it works in a broader range of conditions or patients than the evidence shows. Meta bars promised outcomes in a set time without qualifiers.',
              'Scenes are boarded as daily life, with no “after” framing and no countdown. Where risk text runs, the shots under it are boarded to sit still.',
            ],
            [
              'Patient testimonial to camera',
              '16 CFR 465.2 bars a testimonial that misrepresents that the person exists or used the product. A clinic generally needs a real patient\'s written authorization under HIPAA before using their story in marketing.',
              'No generated patient. A real patient\'s words appear as text or voice, with permission, quoted exactly and labelled.',
            ],
            [
              'Price and offer super',
              'The FTC\'s proposed NextMed order would bar misrepresenting the cost of telehealth services, including what the price covers.',
              'The price, what it includes and the terms are typeset from the offer your counsel approved, on screen long enough to read.',
            ],
          ]}
        />
      </GuideSection>

      <GuideSection id="how" eyebrow="How it gets made" title="AI video generation for healthcare ads: TRT, HRT and GLP-1 clinics" alt>
        <p>
          {PRODUCTION.summary} For a clinic or telehealth company, {studio} builds the ad around the approval, in this
          order:
        </p>
        <ol>
          <li>
            <strong>Claims and disclosure copy first.</strong> The script, every claim, the price line, the risk copy and
            each platform&apos;s disclaimer go to your counsel before a frame is generated. The pictures are made to fit
            approved words.
          </li>
          <li>
            <strong>Boards your counsel can strike.</strong> Every shot is drawn as a board with its framing, motion and
            on-screen text. A shot that implies a result, a patient or a clinician is cut on paper.
          </li>
          <li>
            <strong>Generation passes.</strong> Each shot is generated, checked against its board and regenerated until
            the faces, hands and movement hold up on a large screen.
          </li>
          <li>
            <strong>Your brand and product, set in the edit.</strong> The logo, the app screens, the box and the label
            come from your files and are placed in the edit. Generators redraw text as shapes, so no word on screen is
            left to them.
          </li>
          <li>
            <strong>Calm shots under risk text.</strong> Where the ad carries risk information, the shots behind it are
            boarded to sit still, so nothing on screen competes with it.
          </li>
          <li>
            <strong>A version for each platform.</strong> Meta, Google and YouTube, and TV or streaming if you buy it,
            each get their own cut, length and aspect ratio, with the disclosures that placement asks for.
          </li>
        </ol>
        <p>
          {quote}. For a clinic ad the quote moves with length, the number of scenes, the number of platform versions and
          how many review rounds your counsel runs. Turnaround is set with you at the brief. What review rounds and risk
          sections add to a drug ad is on{' '}
          <Link href="/guides/pharmaceutical-commercial-cost">pharmaceutical commercial cost</Link>, the drug brands that
          have run AI ads are on <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>, and the page
          for pharmacies, compounding pharmacies included, is{' '}
          <Link href="/pharmacy-commercial-production">pharmacy commercial production</Link>.
        </p>
        <p>
          Every {studio} frame is generated, so an ad that needs your medical director, your nurses or a real patient on
          screen as themselves needs a camera.
        </p>
        <p>
          This page is not legal or regulatory advice. Your counsel and compliance team decide what each ad says and
          shows, and {studio} does not certify any ad as compliant.
        </p>
      </GuideSection>

      <GuideFit
        title={`What a clinic or telehealth company gets from ${studio}`}
        hire={[
          'A telehealth marketing lead whose GLP-1 ads keep getting rejected and who wants creative built from approved claims outward.',
          'A TRT or men\'s health clinic founder who needs an ad about the service and the process, with every line on prescribing signed off by counsel.',
          'An HRT or menopause care brand that needs risk copy typeset from the current label in every cut.',
          'An agency buying media for clinics that needs a version for each platform, each with its own disclosures.',
        ]}
        get={[
          'Claims, prices, risk copy and platform disclaimers typeset in the edit from copy your counsel approved, never drawn by the generator.',
          'Every shot boarded before it is generated, so a frame that implies a patient, a clinician or a result is cut on paper.',
          'Generated people who are portrayals, never presented as patients or as your staff.',
          'Your real logo, app screens and product set in the edit from your files.',
          'A cut for each platform the media plan buys, in the lengths and aspect ratios each one needs.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-video-production-healthcare', title: 'AI video production for pharma and healthcare', note: `What ${studio} makes for pharma, pharmacy, lab and medical companies, and how claims get through review.` },
          { href: '/guides/isi-pharma-video-ads', title: 'ISI in pharma video ads', note: 'What the major statement must do in a 60, 30 and 15-second cut when an ad names a drug.' },
          { href: '/guides/ai-ad-labeling-laws', title: 'AI ad labeling laws', note: 'When a generated person in an ad needs a label, by state and by platform.' },
          { href: '/ai-ugc-reels', title: 'AI UGC ads', note: 'Creator-style ads with generated presenters who deliver ad lines and never pose as customers.' },
          { href: '/guides/pharmaceutical-commercial-cost', title: 'Pharmaceutical commercial cost', note: 'What review rounds, risk sections and channel versions add to a drug ad.' },
        ]}
      />

      <GuideCta
        title="Send the claims your counsel approved"
        body={`Tell us what you prescribe, where the ad runs, which platforms you are certified on and the claims and disclosures your counsel has signed off. ${studio} comes back with a creative brief and a quote.`}
      />
    </Guide>
  )
}
