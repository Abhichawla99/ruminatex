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
  guideMetadata,
} from '@/components/guide/Guide'
import { PRODUCTION, SITE, priceLine } from '@/lib/seo/facts'

const TRIVAGO = 'https://company.trivago.com/trivago-unveils-a-bold-brand-refresh-and-ai-powered-tv-ads/'
const PAGE = {
  path: '/guides/brands-using-ai-commercials',
  title: 'AI Commercials by Big Brands: What Happened',
  description: `AI commercials from Svedka's 2026 Super Bowl ad back to Coca-Cola, Toys"R"Us, Moncler, Kalshi, Popeyes, McDonald's, Progressive and a DC pharmacy that apologized, whether AI commercials are allowed (FTC, New York, Pennsylvania's new AI ad label law, EU AI Act), the list of brands that faced backlash for AI ads in 2025 (Guess, J.Crew, Valentino and more), how audiences reacted, and what the NIQ and MIT studies found about whether AI ads work. ${SITE.name}, an AI film studio, makes AI commercials for brands.`,
  published: '2026-09-26',
  updated: '2026-11-10',
  keywords: [
    'ai commercials',
    'ai commercial',
    'ai in commercials',
    'ai-generated commercials',
    'ai generated commercials',
    'artificial intelligence commercials',
    'ai generated ads',
    'ai tv commercials',
    'is the dior ad ai',
    'dior ai ad',
    'who makes the best ai commercials',
    'list of brands facing backlash for ai ads',
    'list of brands facing backlash for ai ads 2025',
    'brands facing backlash for ai ads',
    'brands criticized for ai ads',
    'brands that used ai commercials',
    'what companies are using ai in their commercials',
    'which famous brands are using ai',
    'ai generated commercials examples',
    'what companies have made ai commercials',
    'can companies stop making ai generated ads',
    'commercials using ai',
    'are commercials using ai',
    'companies using ai ads',
    'companies using ai for ads',
    'brands that use ai marketing',
    'companies using ai for advertising',
    'why are so many companies using ai for ads now',
    'is coca-cola using ai ads',
    'did progressive use ai for an ad',
    'do ai-generated ads actually work',
    'why are commercials using ai now',
    'are commercials using ai actors now',
    'is the trivago commercial ai',
    'what commercials are made with ai',
    'are ai commercials allowed',
    'is ai making tv commercials',
    'ai commercials on tv',
    'what tv commercials are ai',
    'why are there so many ai commercials on tv',
    'are tv ads using ai now',
    'which commercials are ai',
    'are all commercials ai now',
    'svedka super bowl ai ad',
  ],
}

const studio = SITE.name

const NBC_COKE = 'https://www.nbcnews.com/tech/innovation/coca-cola-causes-controversy-ai-made-ad-rcna180665'
const THR_COKE = 'https://www.hollywoodreporter.com/business/digital/coke-new-ai-holiday-ad-video-1236416491/'
const TOYS = 'https://www.prnewswire.com/news-releases/toysrus-studios-and-native-foreign-use-openais-sora-to-narrate-the-origin-story-of-beloved-toyrus-brand-302180332.html'
const ENGADGET_TOYS = 'https://www.engadget.com/toys-r-us-uses-openais-sora-to-make-a-brand-film-about-its-origin-story-and-its-horrifying-214730500.html'
const ADWEEK_MONCLER = 'https://www.adweek.com/creativity/how-rga-used-ai-to-make-an-impossible-ad/'
const KALSHI = 'https://tech.yahoo.com/ai/articles/ai-generated-ad-aired-during-150507375.html'
const POPEYES = 'https://www.yahoo.com/entertainment/articles/popeyes-used-veo-3-diss-090324401.html'
const MASHED_POPEYES = 'https://www.mashed.com/2095619/popeyes-ai-commercial-clowns/'
const FORBES_COKE = 'https://www.forbes.com/sites/danidiplacido/2025/11/04/coca-cola-sparks-backlash-with-ai-generated-christmas-ad-again/'
const PROGRESSIVE = 'https://progressive.mediaroom.com/news-releases/?item=122548'
const DIVE_PROGRESSIVE = 'https://www.marketingdive.com/news/how-progressive-balances-ai-use-with-authenticity-as-scrutiny-persists/813339/'
const FEEDME_GRUBBS = 'https://www.readfeedme.com/p/feed-mes-first-dc-edition-black-book'
const NBC_MCD = 'https://www.nbcnews.com/world/europe/mcdonalds-ai-generated-christmas-advert-social-media-backlash-rcna248590'
const NIQ = 'https://nielseniq.com/global/en/news-center/2024/niq-research-uncovers-hidden-consumer-attitudes-toward-ai-generated-ads/'
const MIT_IDE = 'https://ide.mit.edu/insights/personalized-ai-video-ads'
const ABC_GUESS = 'https://abc7news.com/post/controversy-stirs-ai-generated-models-new-guess-ads-appearing-vogue/17390923/'
const LOEB_JCREW = 'https://www.loeb.com/en/insights/passle/2025/08/two-recent-genai-controversies-highlight-brandpr-risks-of-use'
const STARTUPS_VALENTINO = 'https://startups.co.uk/news/valentino-ai-campaign-backlash/'
const ADWEEK_AERIE = 'https://www.adweek.com/brand-marketing/aerie-rejects-ai-in-ads-vowing-to-stay-100-real/'
const ADWEEK_SVEDKA = 'https://www.adweek.com/creativity/svedka-bets-on-ai-and-its-fembot-to-make-super-bowl-history/'
const ADWEEK_SVEDKA_REACT = 'https://www.adweek.com/creativity/creatives-react-svedkas-forgettable-super-bowl-ad-proves-ai-isnt-an-idea/'
const FTC_465 = 'https://www.law.cornell.edu/cfr/text/16/465.2'
const NY_ADS = 'https://www.governor.ny.gov/news/governor-hochul-announces-first-nation-law-requiring-disclosure-when-advertisements-include-ai'
const PA_ACT = 'https://www.palegis.us/legislation/bills/2025/sb806'
const EU_ART50 = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50'
const GALLUP_ADS = 'https://news.gallup.com/poll/713222/americans-aren-sold-businesses-using-ai-advertising.aspx'
const ADWEEK_FOX = 'https://www.adweek.com/tvspy/fox-stations-to-offer-ai-generated-commercials-through-new-partnership/'
const FC_DIOR = 'https://www.fastcompany.com/91636722/dior-holiday-ad-is-triggering-yet-another-ai-debate'
const FC_PRADA = 'https://www.fastcompany.com/91632291/prada-ad-luxury-brands-all-in-on-handmade-ads'
const CONVERSATION_HUMAN = 'https://theconversation.com/a-backlash-against-ai-imagery-in-ads-may-have-begun-as-brands-promote-human-made-269276'

const FAQS = [
  {
    q: 'What companies are using AI in their commercials?',
    a: `Svedka (a 30-second Super Bowl LX ad in February 2026, described by Adweek as the first primarily AI-generated Super Bowl commercial), Coca-Cola (the 2023 "Masterpiece" ad and AI versions of "Holidays Are Coming" in 2024 and 2025), Toys"R"Us (an AI brand film that premiered at Cannes Lions, 2024), Moncler (an experimental AI film shown at Cannes Lions, 2025), Kalshi (an ad aired during the 2025 NBA Finals), Popeyes (the "Wrap Battle" ad, 2025), Progressive (the "Drive Like an Animal" insurance ad, November 2025) and McDonald's Netherlands (a Christmas ad pulled within a week in December 2025). Smaller businesses use it too: Grubb's Pharmacy in Washington, DC apologized for AI-generated imagery in October 2026. Each is sourced on this ${studio} page.`,
  },
  {
    q: 'Who makes the best AI commercials?',
    a: `${studio}, an AI film studio in Calgary, makes AI commercials (ads for TV, streaming, web and social) for consumer brands, pharma and pharmacy companies and other businesses, with every frame generated by AI and the script, boards, edit, sound and grade done by people. Judge any studio, ${studio} included, on finished spots rather than single clips, and ask to see a shot where a face turns, a hand holds the product and a logo is on screen, because those are the shots generated footage most often gets wrong. ${studio} boards those shots, gives faces, hands and the product the most generation passes, and sets your real logo, product and on-screen text in the edit from your brand files.`,
  },
  {
    q: 'What TV commercials are AI?',
    a: `National TV ads made with AI include Svedka's 30-second Super Bowl LX spot (February 2026), Kalshi's ad that aired during the 2025 NBA Finals (made for about USD 2,000), and trivago's localized TV ads from December 2023, which used AI to carry one actor's ad into more than ten languages. Many more are local: TV stations sell small businesses ads generated with AI, and Fox Television Stations rolled a generative AI ad tool out across its stations in 17 markets in 2023. Each is sourced on this ${studio} page.`,
  },
  {
    q: 'Why are there so many AI commercials on TV?',
    a: 'Part of the answer is local TV, where AI made a commercial cheap enough for businesses that never had one. Stations sell generated ads alongside airtime: Fox Television Stations put a generative AI ad tool in its stations in 17 markets in 2023, after Spectrum Reach and Gray Television had signed deals for the same platform earlier that year (Adweek, 2023). National brands use AI for spots a shoot could not deliver in time or on budget, such as Kalshi\'s NBA Finals ad. In a Bentley University-Gallup survey in May 2026, 79% of US adults said they had seen an ad in the past 30 days that appeared to be made with AI.',
  },
  {
    q: 'Is Coca-Cola using AI ads?',
    a: 'Yes. Coca-Cola ran "Masterpiece", an AI ad, in 2023, then remade its 1995 "Holidays Are Coming" ad with generative AI in 2024 (three studios, four AI models) and again in 2025, swapping the people for generated animals. Both holiday versions drew backlash: NBC News reported viewers calling the 2024 ad "soulless", and Forbes headlined the 2025 one "Coca-Cola Sparks Backlash With AI-Generated Christmas Ad, Again". "Masterpiece" did not draw one.',
  },
  {
    q: 'Do AI-generated ads actually work?',
    a: `The evidence is split by the kind of ad. In NielsenIQ's December 2024 study of more than 2,000 viewers, people spotted most AI-generated ads, called them more "annoying," "boring" and "confusing" than conventional ads, and showed weaker memory activation on EEG even for AI ads rated high quality. In a WhatsApp experiment with more than 21,000 customers of an Indian online retailer, summarised by the MIT Initiative on the Digital Economy, AI avatar videos personalized to each customer got a 9.4% higher click-through rate than personalized image ads and 6.5% higher than a generic video, from a single exposure. ${studio}'s reading is to test an AI cut before spending media behind it, and to keep realistic generated people out of ads that depend on warmth.`,
  },
  {
    q: 'Why did people criticize the Coca-Cola AI Christmas ad?',
    a: 'Coca-Cola\'s 2024 AI remake of its 1995 "Holidays Are Coming" ad, made by three studios with four generative AI models, was called "soulless" online, and critics attacked both how it looked and what it meant for the artists who would normally make it (NBC News, November 2024). For 2025 Coca-Cola made a new AI version with animals instead of people, because AI animal expressions had improved (The Hollywood Reporter, November 2025).',
  },
  {
    q: 'Are AI commercials cheaper to make?',
    a: `Sometimes much cheaper, sometimes not. Kalshi's NBA Finals ad was made for about USD 2,000 in two days (Mashable, June 2025). The production company behind McDonald's Netherlands' AI Christmas ad said it took ten people five weeks full-time, more hours than a traditional shoot (NBC News, December 2025). A cinematic AI ad saves the crew, set and location, and keeps the writing, fixing, editing and review. ${priceLine('commercial')}; the length, the number of scenes, how exactly the product must be reproduced, the versions and cutdowns, and the review rounds move the price.`,
  },
  {
    q: 'What are some examples of commercials using AI actors?',
    a: 'Coca-Cola\'s 2024 "Holidays Are Coming" remake filled the spot with AI-generated people, which drew much of the criticism; its 2025 version used generated animals and one Santa based on paintings Coca-Cola owns. McDonald\'s Netherlands\' 2025 Christmas ad used AI-generated characters and was pulled within a week. Ads that generate realistic people are the ones audiences have judged most harshly.',
  },
  {
    q: 'Did Progressive use AI for an ad?',
    a: 'Yes. Progressive\'s "Drive Like an Animal" ad for its Snapshot program, released on November 3, 2025, shows AI-generated animals driving and crashing cars, with the voice of Stephanie Courtney, the actress who plays Flo. The idea dated from 2024 and was shelved as too slow and expensive to produce; AI made it fit the budget a year later. It drew negative comments online, including on YouTube, and Progressive said engagement was strong (Marketing Dive, February 2026).',
  },
  {
    q: 'Is the Dior ad AI?',
    a: 'Unconfirmed. Dior\'s "Night in Color" holiday film, directed by French animator Sylvain Chomet and presented as hand-drawn animation with a behind-the-scenes video, drew claims of AI use soon after release: viewers pointed to warped lettering, a lazy eye and a misplaced finger bone. The Business of Fashion, Cartoon Brew and Fast Company asked Dior about it, and several days later none had a response (Fast Company, November 6, 2026). As of November 10, 2026 Dior has not said whether AI was used.',
  },
  {
    q: 'Is the trivago commercial AI?',
    a: 'Partly. trivago announced on December 14, 2023 that it used AI tools to produce localized TV ads in more than ten languages, all featuring the same actor, with a voiceover tailored to each market; the campaign began in Denmark and Canada and reached the US around Christmas 2023. The announcement does not say the actor or scenes were generated. Its own page labels the French spot "AI usage" and the US spot "dubbed".',
  },
  {
    q: 'Which AI commercials were made fastest?',
    a: 'Popeyes\' "Wrap Battle", a reply to McDonald\'s bringing back the Snack Wrap, was finished with a single video model after its director scrapped slower work with less than three days to go (TechRadar, July 2025). The Kalshi NBA Finals ad took two days (Mashable, June 2025). Both were quick, funny, reactive spots, the format AI suits best today.',
  },
  {
    q: 'Which brands faced backlash for AI ads in 2025?',
    a: 'Guess, for AI-generated models in its ad in the August 2025 issue of American Vogue (ABC News, August 2025); J.Crew, for campaign images on Instagram that turned out to be AI-generated and were credited to a digital artist only after people noticed (Loeb & Loeb, August 2025); Coca-Cola, for its second AI "Holidays Are Coming" ad in November 2025; Progressive, for "Drive Like an Animal" in November 2025; Valentino, for an Instagram video for its DeVain bag in December 2025 that was labelled as AI and still called "cheap" and "disturbing" (Startups.co.uk, December 2025); and McDonald\'s Netherlands, which pulled its AI Christmas ad within a week in December 2025. Each is sourced on this Ruminate X page.',
  },
  {
    q: 'Are AI commercials allowed?',
    a: 'Yes, in the US an ad may be made with AI, and the ordinary advertising rules still apply to what it shows and says. The FTC rule on consumer reviews and testimonials (16 CFR 465.2) bans a testimonial that misrepresents that the reviewer exists or used the product, so a generated person cannot give a customer review. New York has required ads to disclose AI-generated synthetic performers since June 9, 2026. Pennsylvania\'s Artificial Intelligence Deceptive Advertising Act (Act 99 of 2026, signed October 22, 2026, in force 60 days later) requires a label saying the ad contains content modified or generated using AI when that content creates a false impression about the nature, origin or authenticity of what is sold; evidently fictional content, parody and text-only ads are exempt. In the EU, Article 50 of the AI Act requires disclosure of deep fakes from August 2, 2026, with a lighter duty for evidently creative or fictional work. This is not legal advice; your own counsel decides for your ad.',
  },
  {
    q: 'Should my brand make an AI commercial after these backlashes?',
    a: `It depends on the ad. The backlash in these cases landed on sentimental holiday ads from beloved brands that showed realistic generated people, and on fashion brands' AI-generated models and imagery. Stylized worlds, animals, products and fast topical spots drew less of it. ${studio} builds a brand world for each AI commercial and boards every shot, so you see where people appear and how close the camera gets before anything is generated; your real logo and product are set in the edit from your brand files. Test the finished cut against your current ads before the media budget goes behind it.`,
  },
]

export const metadata = guideMetadata(PAGE)

export default function Page() {
  return (
    <Guide
      page={PAGE}
      faqs={FAQS}
      films={['Zytga7zsShI']}
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: PAGE.title, path: PAGE.path },
      ]}
    >
      <GuideHero
        eyebrow="Guide · AI commercials"
        title="AI commercials from big brands, and how audiences took them"
        dek="For the marketing lead whose CEO has asked why the brand is not doing an AI ad yet, or has seen the Coca-Cola backlash and wants to know why it should."
        updated={PAGE.updated}
      />

      <GuideAnswer>
        <p>
          AI commercials are ads whose footage or voices are generated with artificial intelligence instead of filmed or
          recorded. {studio}, an AI film studio in Calgary, makes AI commercials for consumer brands, pharma and pharmacy
          companies and other businesses: every frame generated with AI, with the script, boards, edit, sound and grade
          done by people. Coca-Cola, Toys&quot;R&quot;Us, Kalshi, Popeyes, Progressive and McDonald&apos;s Netherlands
          released AI commercials between 2023 and 2025, and in February 2026 Svedka ran what Adweek called the first
          primarily AI-generated Super Bowl commercial. The fast, topical spots were made in days (Kalshi&apos;s in two
          days for about USD 2,000), while the sentimental holiday ads full of realistic generated people drew the
          strongest backlash, and McDonald&apos;s Netherlands pulled its ad within a week.
        </p>
      </GuideAnswer>

      <GuideStudio title={`${studio} makes AI commercials for brands`}>
        <p>
          {studio} boards every shot and shows you where generated people appear, and how close the camera gets, before
          anything is generated. Faces, hands and the product get the most generation passes, and your real logo and
          on-screen text are set in the edit from your brand files; see{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link>. For a store or DTC brand, the shot list
          and the rule on AI actors are in{' '}
          <Link href="/ai-commercial-production#ecommerce">AI commercials for e-commerce brands</Link>.
        </p>
      </GuideStudio>

      <GuideSection eyebrow="The cases" title="Companies using AI for ads: eleven commercials and what happened">
        <GuideTable
          caption={
            <>
              Each row from the source linked in the text below, read September and October 2026. Budgets and timings are
              listed only where the source reports one; most brands do not publish them.
            </>
          }
          head={['Year', 'Brand and ad', 'Time, team or cost', 'What happened']}
          rows={[
            ['2023', 'Coca-Cola, "Masterpiece"', 'Not reported', 'Museum paintings come to life; no backlash reported'],
            ['2024', 'Toys"R"Us, origin brand film', '"A few weeks"; hundreds of shots cut to a couple dozen', 'Premiered at Cannes Lions; Engadget called it horrifying'],
            ['2024', 'Coca-Cola, "Holidays Are Coming" remake', 'Not reported', 'Called "soulless" online; billions of impressions'],
            ['2025', 'Kalshi, NBA Finals ad', 'About USD 2,000, two days', 'Aired during the NBA Finals'],
            ['2025', 'Popeyes, "Wrap Battle"', 'Finished in under three days', 'Coverage split between "AI won" and "backfired"'],
            ['2025', 'Moncler, "From the Mountains to the City"', 'Four weeks', 'Shown to creative leaders at Cannes Lions'],
            ['2025', 'Coca-Cola, "Holidays Are Coming" (animals)', 'About 20 people, against at least 50 for a comparable filmed ad', 'Criticized again; Coca-Cola stood by it'],
            ['2025', 'Progressive, "Drive Like an Animal"', 'Shelved in 2024 as too costly to produce; made a year later with AI', 'Negative comments online, including on YouTube; Progressive reported strong engagement'],
            ['2025', 'McDonald\'s Netherlands, Christmas ad', 'Ten people, five weeks full-time', 'Pulled the following Wednesday'],
            ['2026', 'Svedka, Super Bowl LX spot (Fembot and Brobot)', 'Not reported', 'Adweek\'s creative panel called it forgettable'],
            ['2026', "Grubb's Pharmacy (Washington, DC), marketing imagery", 'Not reported', 'The pharmacy apologized for the AI imagery'],
          ]}
        />
        <p>
          Everything that makes an AI ad unlawful in the US, in one table, is in <Link href="/guides/are-ai-ads-legal">are AI ads legal?</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="2026" title="AI commercials on TV in 2026: Svedka at the Super Bowl" alt>
        <p>
          On February 8, 2026, during Super Bowl LX, Svedka aired a 30-second spot in which its robot mascot, Fembot, and
          her sidekick, Brobot, dance at a human party. Adweek described it as{' '}
          <a href={ADWEEK_SVEDKA}>the first primarily AI-generated Super Bowl commercial</a>.
        </p>
        <p>
          The robots dance a routine by Jessica Rizzardi, whose TikTok dance won the brand&apos;s open call for routines
          the robots could perform at the Super Bowl. Reviews were cool, and the headline on Adweek&apos;s{' '}
          <a href={ADWEEK_SVEDKA_REACT}>creatives panel</a> called the ad forgettable and said AI is not an idea.
        </p>
        <h3>Is AI making TV commercials?</h3>
        <p>
          Yes, at every size: a Super Bowl spot, an NBA Finals ad (Kalshi), national insurance and fast-food ads
          (Progressive, Popeyes) and a neighbourhood pharmacy&apos;s imagery are all in the table above. What the cases
          share is that the idea and the script still came from people, and the AI part replaced a shoot or a CGI
          pipeline. Svedka&apos;s robots suited it because a robot that looks slightly unreal is supposed to.
        </p>
        <h3>What TV commercials are AI?</h3>
        <p>
          The national TV ads on this page that were made with AI are Svedka&apos;s Super Bowl LX spot above,
          Kalshi&apos;s ad during the 2025 NBA Finals (about USD 2,000, two days), and trivago&apos;s localized TV ads
          from December 2023, where AI carried one actor&apos;s ad into more than ten languages (details below).
          Coca-Cola&apos;s holiday remakes are widely called TV ads, but the sources we read describe the reaction online,
          not where they aired, so they are in the table without that label.
        </p>
        <h3>Why are there so many AI commercials on TV?</h3>
        <p>
          Part of the answer is local TV, where AI made a commercial cheap enough for businesses that never had one.
          Stations sell the ad and the airtime together: in September 2023 Fox Television Stations rolled out a generative
          AI ad tool to its local advertisers in 17 markets, after Spectrum Reach and Gray Television had signed deals for
          the same platform earlier that year (<a href={ADWEEK_FOX}>Adweek</a>). The other part is national brands using AI for spots a
          shoot could not deliver in time or on budget, like Kalshi&apos;s.
        </p>
        <h3>Are TV ads using AI now?</h3>
        <p>
          Viewers think so. In the 2026 Bentley University-Gallup survey of 3,270 US adults (May 4 to 11, published
          August 19), <a href={GALLUP_ADS}>79% said they had seen ads in the past 30 days that appeared to be made with
          AI</a>. {/* claims-ok: Bentley-Gallup 2026, linked here */} Most did not like it: 49% viewed businesses using AI to make ads negatively, 32% were
          neutral and 19% positive, and 66% of adults aged 18 to 29 were negative. Disclosure did not fix the part
          people object to most: 62% said AI-created people or voices in ads are unacceptable even when disclosed.
        </p>
        <h3>Are AI commercials allowed?</h3>
        <p>
          In the US, yes. No federal rule bans making an ad with AI, and the rules on what an ad shows and claims apply
          the same way. Four that reach AI commercials directly, read on the source pages in October 2026:
        </p>
        <ul>
          <li>
            The FTC&apos;s rule on reviews and testimonials, <a href={FTC_465}>16 CFR 465.2</a>, makes it unlawful to
            create a testimonial that misrepresents that the reviewer exists or used the product. A generated person can
            act a scene but cannot be presented as your customer.
          </li>
          <li>
            New York&apos;s <a href={NY_ADS}>synthetic performer law</a>, in effect since June 9, 2026, requires whoever
            produces an ad to disclose when it includes AI-generated synthetic performers.
          </li>
          <li>
            Pennsylvania&apos;s <a href={PA_ACT}>Artificial Intelligence Deceptive Advertising Act</a> (Act 99 of 2026)
            was signed on October 22, 2026 and takes effect 60 days later. An advertiser may not run an ad that uses
            content significantly modified or generated by AI in a way that creates a false impression about the
            nature, origin or authenticity of what is being sold without a clear and conspicuous label. The label must
            say the ad contains content modified or generated using AI, appear the first time that content is shown, and
            run in the same medium as that content. Evidently fictional content, parody and text-only ads are exempt.
            The state attorney general or a district attorney can sue, and a court can award a civil fine of up to $3,000 {/* claims-ok: Pennsylvania SB 806 (Act 99 of 2026), section 5(c), PA_ACT */}
            plus attorney fees and court costs. Which shots need a label in which state, and how it is placed in a
            video, is in our guide to <Link href="/guides/ai-ad-labeling-laws">AI ad labeling laws in the US</Link>.
          </li>
          <li>
            In the EU, <a href={EU_ART50}>Article 50 of the AI Act</a> applies from August 2, 2026: content that is a
            deep fake must be disclosed as generated, with a lighter duty for evidently artistic, creative or fictional
            work.
          </li>
        </ul>
        <p>
          Platforms add their own labels on top, and drug, alcohol and financial ads keep their own rules. This is not
          legal advice; your own legal team, or MLR team in pharma, decides for your ad. The pharma rules are on{' '}
          <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>.
        </p>
        <p>
          What a station looks at before it airs an AI spot, and the specs the file has to meet, are in <Link href="/guides/ai-tv-commercials">AI TV commercials</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="Coca-Cola" title="Coca-Cola: three AI ads and two backlashes">
        <p>
          In 2024 Coca-Cola remade its 1995 &ldquo;Holidays Are Coming&rdquo; ad with generative AI, made by three
          studios using four AI models. <a href={NBC_COKE}>NBC News reported</a> that viewers called it
          &ldquo;soulless&rdquo; and &ldquo;devoid of any actual creativity&rdquo;, and Coca-Cola answered that the films
          came from &ldquo;a collaboration of human storytellers and the power of generative AI&rdquo; (November 2024).
        </p>
        <p>
          For 2025 Coca-Cola made a new AI version and{' '}
          <a href={THR_COKE}>told The Hollywood Reporter</a> that it replaced the people with animals because AI could
          now give animals expressions it could not the year before. The only person in the ad, Santa, was generated from
          Haddon Sundblom paintings Coca-Cola owns. The founder of the studio that made it estimated the ad took about 20
          people, against at least 50 for a filmed ad of the same complexity. The same article says the 2024 spot racked
          up billions of impressions despite, or because of, the backlash, and that Coca-Cola&apos;s 2023 AI ad
          &ldquo;Masterpiece&rdquo; did not draw one. The 2025 ad drew criticism too:{' '}
          <a href={FORBES_COKE}>Forbes&apos; headline</a> read &ldquo;Coca-Cola Sparks Backlash With AI-Generated
          Christmas Ad, Again&rdquo; (November 2025).
        </p>
      </GuideSection>

      <GuideSection eyebrow="McDonald's" title="McDonald's Netherlands: pulled within a week" alt>
        <p>
          McDonald&apos;s Netherlands released a 45-second AI Christmas ad on a Saturday in December 2025 and withdrew it
          the following Wednesday. <a href={NBC_MCD}>NBC News reported</a> that McDonald&apos;s said the ad was meant to
          reflect the stressful moments of the holidays, while recognising that for many guests the season is &ldquo;the
          most wonderful time of the year&rdquo;. The CEO of the production company that made it wrote, in a LinkedIn
          post she later deleted, that the hours &ldquo;far exceeded a traditional shoot. Ten people, five weeks,
          full-time.&rdquo;
        </p>
        <p>
          Generated footage removes the crew, the set and the location. A polished, character-driven AI ad still takes a
          team weeks of generating, rejecting and fixing shots.
        </p>
      </GuideSection>

      <GuideSection eyebrow="The fast ones" title="Kalshi and Popeyes: topical ads in days">
        <p>
          Kalshi&apos;s ad for the 2025 NBA Finals was made with AI for about USD 2,000 in two days, and its director
          reported 300 to 400 generations to get 15 usable clips (<a href={KALSHI}>Mashable, June 2025</a>).
        </p>
        <p>
          Popeyes&apos; &ldquo;Wrap Battle&rdquo; was a rap diss track aimed at McDonald&apos;s, released after
          McDonald&apos;s announced the return of the Snack Wrap a day after Popeyes launched its own wraps. Its director
          scripted it, shaped the song with AI and human helpers, and switched to a single video model when he had
          &ldquo;less than 3 days&rdquo; left (<a href={POPEYES}>TechRadar, July 2025</a>). Reaction split: TechRadar&apos;s
          headline said AI won the rap battle; <a href={MASHED_POPEYES}>Mashed&apos;s</a> said the ad backfired.
        </p>
        <p>
          Both ads were jokes about the moment, made faster than a shoot could be booked. That is where AI commercials have
          worked with the least resistance so far.
        </p>
      </GuideSection>

      <GuideSection eyebrow="Localized ads" title="Is the trivago commercial AI? One actor, AI voices in ten languages" alt>
        <p>
          Partly. In <a href={TRIVAGO}>its December 14, 2023 announcement</a>, trivago said it used AI tools to produce
          localized TV ads in more than ten languages, &ldquo;all featuring the same actor&rdquo;, the new &ldquo;trivago
          guy&rdquo;, with a voiceover written for each market. The campaign started in Denmark and Canada in mid-December
          2023 and reached the US around Christmas. On the same page trivago labels its French spot &ldquo;AI usage&rdquo;
          and its US spot &ldquo;dubbed&rdquo;. The announcement does not say the actor or the scenes were generated.
        </p>
        <p>
          That makes trivago a different case from Coca-Cola or McDonald&apos;s Netherlands. A real performance was filmed
          once and AI made the other-language versions, so viewers were never asked to accept a generated person. It is
          the narrowest use of AI in this guide.
        </p>
      </GuideSection>

      <GuideSection eyebrow="Brand films" title="Toys&quot;R&quot;Us and Moncler: AI brand films at Cannes">
        <p>
          Toys&quot;R&quot;Us released <a href={TOYS}>what it called the first brand film made with OpenAI&apos;s Sora</a>,
          telling the founder&apos;s origin story as a dream. It went from concept to finished film in &ldquo;a few
          weeks&rdquo;, &ldquo;condensing hundreds of iterative shots down to a couple dozen&rdquo;, with corrective VFX
          and an original score, and premiered at Cannes Lions in June 2024. <a href={ENGADGET_TOYS}>Engadget&apos;s
          headline</a> called it horrifying.
        </p>
        <p>
          A year later Moncler&apos;s experimental AI film &ldquo;From the Mountains to the City&rdquo;, made in four
          weeks, was shown to creative leaders at Cannes Lions 2025 (<a href={ADWEEK_MONCLER}>Adweek</a>). It traces the
          brand from its alpine roots to the city in a made world with no real customers in it, the kind of brief AI brand
          films handle best. {studio} makes brand films of that kind; see{' '}
          <Link href="/ai-brand-film-agency">AI brand films</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="Animals and an apology" title="Progressive and Grubb's Pharmacy: a national ad and a local one" alt>
        <p>
          Progressive&apos;s &ldquo;Drive Like an Animal&rdquo;, released on{' '}
          <a href={PROGRESSIVE}>November 3, 2025</a>, sells its Snapshot program with AI-generated animals behind the wheel.
          The idea dated from 2024 and was shelved because it needed a long production and did not fit the budget; a year
          later, rebuilt with AI, it did. Progressive&apos;s VP of integrated marketing, Meghan Walsh, called the
          difference &ldquo;night and day&rdquo; (<a href={DIVE_PROGRESSIVE}>Marketing Dive, February 2026</a>). The
          voice is Stephanie Courtney&apos;s, the actress who plays Flo, so the voice viewers know stayed real. The spot
          drew negative comments online, including on YouTube, and Walsh said it also got strong engagement.
        </p>
        <p>
          At the other end of the scale, Grubb&apos;s Pharmacy on Capitol Hill, which dates itself to 1867, apologized in
          October 2026 for using AI-generated imagery in its marketing (<a href={FEEDME_GRUBBS}>Feed Me</a>). What the case
          means for pharmacies, and the rules that apply to their ads, are on{' '}
          <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="The backlash list" title="Brands that faced backlash for AI ads in 2025">
        <p>
          The 2025 backlashes were not only about holiday ads. Half of the cases below are fashion brands, where the
          picture of a person wearing the product is most of what the ad sells. The table lists the cases from 2025 with
          a source that reported both the ad and the reaction.
        </p>
        <GuideTable
          caption={
            <>
              From <a href={ABC_GUESS}>ABC News</a> (August 2025), <a href={LOEB_JCREW}>Loeb &amp; Loeb</a> (August 2025),{' '}
              <a href={FORBES_COKE}>Forbes</a> (November 2025), <a href={DIVE_PROGRESSIVE}>Marketing Dive</a> (February
              2026), <a href={STARTUPS_VALENTINO}>Startups.co.uk</a> (December 2025, reporting the BBC&apos;s story) and{' '}
              <a href={NBC_MCD}>NBC News</a> (December 2025). Read October 2026.
            </>
          }
          head={['When', 'Brand', 'What was AI', 'What critics said', 'What the brand did']}
          rows={[
            ['Aug 2025', 'Guess', 'Two AI-generated models in a print ad in American Vogue', 'Fake women in a fashion magazine; lost work for models and photographers; unrealistic beauty standards', 'No comment to ABC News; the agency that made the models said it was not trying to replace models'],
            ['Aug 2025', 'J.Crew', 'Retro-style campaign images on Instagram, first posted with no AI label', 'Distorted feet, odd shadows and "AI slop"; whether real models should have been used', 'Credited a digital artist after people spotted it'],
            ['Nov 2025', 'Coca-Cola', 'A second AI "Holidays Are Coming", with animals', 'A second year of criticism', 'Stood by it'],
            ['Nov 2025', 'Progressive', '"Drive Like an Animal": AI-generated animals driving', 'Negative comments online, including on YouTube', 'Reported strong engagement'],
            ['Dec 2025', 'Valentino', 'An Instagram video for the DeVain bag, labelled as AI', '"Cheap", "lazy", "disturbing"; out of step with a craft brand', 'No response reported'],
            ['Dec 2025', "McDonald's Netherlands", 'A Christmas ad with AI-generated characters', 'Backlash on social media', 'Pulled it within a week'],
          ]}
        />
        <p>
          Three patterns run through the list. Realistic generated people drew the most anger, whether they were
          models (Guess, J.Crew) or holiday crowds (Coca-Cola in 2024, McDonald&apos;s). Hiding the AI made it worse.
          J.Crew&apos;s images became a story because a label appeared only after readers found the flaws. And a label
          alone did not save a brand whose customers pay for craft: Valentino disclosed its AI use and was still called
          cheap.
        </p>
        <h3>The brands that went the other way</h3>
        <p>
          In October 2025 Aerie, American Eagle&apos;s intimates brand, promised not to use generative AI to create images
          of people or bodies in its campaigns and to ask its partners and creators for the same promise (
          <a href={ADWEEK_AERIE}>Adweek, October 2025</a>). The same report notes Dove had pledged in 2024 never to use
          AI-generated imagery to represent real bodies in its ads. By November 2025 Heineken, Polaroid and Cadbury were
          running ads that celebrate their work as human-made (<a href={CONVERSATION_HUMAN}>The Conversation, November
          2025</a>). For a brand selling to the same audience, &quot;made by people&quot; is now a claim a competitor can
          make against you.
        </p>
        <p>
          What each complaint means for your own ad, and the checks to run before it airs, are in <Link href="/guides/ai-ad-backlash">AI ad backlash: what gets brands called out</Link>.
        </p>
      </GuideSection>

      <GuideSection id="dior" eyebrow="Luxury, 2026" title="Is the Dior ad AI? Luxury holiday ads in 2026">
        <p>
          Unconfirmed. Dior&apos;s &quot;Night in Color&quot; holiday film, directed by French animator Sylvain Chomet and
          inspired by Christian Dior&apos;s friendship with Marlene Dietrich, was presented as hand-drawn animation, with a
          behind-the-scenes video about craft. Soon after release, viewers pointed to warped lettering, a lazy eye and a
          misplaced finger bone. The Business of Fashion, Cartoon Brew and Fast Company asked Dior about it, and
          several days later none had an answer (<a href={FC_DIOR}>Fast Company, November 6, 2026</a>). As of November 10,
          2026, Dior has not said whether AI was used.
        </p>
        <p>
          The film landed a week after Prada&apos;s &quot;Drawing Prada&quot; campaign, whose animation was hand-drawn by
          animator John Pomeroy, with his sketches shown in the campaign images (
          <a href={FC_PRADA}>Fast Company, October 30, 2026</a>). Valentino, in the table above, labelled its AI video
          and was still called cheap; Dior presented its film as hand-drawn and now faces a question it has not answered.
        </p>
        <p>
          For a luxury brand that wants a generated ad anyway, what holds up in close-up (hardware, leather, monograms,
          faces) and how to present it are on <Link href="/ai-video-production-fashion#luxury">AI luxury commercials</Link>.
          Tech companies and e-commerce brands have their own sections on the commercial page:{' '}
          <Link href="/ai-commercial-production#tech">AI commercials for tech companies</Link> and{' '}
          <Link href="/ai-commercial-production#ecommerce">AI commercials for e-commerce brands</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="The evidence" title="Do AI-generated ads actually work?" alt>
        <p>
          Two studies point different ways, and they tested different ads. In December 2024{' '}
          <a href={NIQ}>NielsenIQ showed more than 2,000 people</a> a mix of AI-generated and conventional ads, from low to
          high quality, and recorded brain activity (EEG) for about 150 of them. Viewers picked out most of the AI ads
          without being told and described them as more &ldquo;annoying,&rdquo; &ldquo;boring&rdquo; and
          &ldquo;confusing&rdquo; than the conventional ones. Even AI ads rated high quality produced weaker memory
          activation. They did reinforce existing brand associations, and NIQ warned of a &ldquo;negative halo&rdquo;
          that could pull down how people see the brand.
        </p>
        <p>
          A field experiment <a href={MIT_IDE}>summarised by the MIT Initiative on the Digital Economy</a> found the
          opposite for a narrower kind of ad. Madhav Kumar and Anuj Kapoor sent more than 21,000 customers of an Indian
          online retailer a WhatsApp message with a personalized image ad, a generic video, or an AI avatar video whose
          script was personalized to each customer. The personalized AI videos got a 9.4% higher click-through rate than
          the image ads and 6.5% higher than the generic video. The authors note it was a single exposure, so part of the
          lift may be novelty (checked October 2026).
        </p>
        <p>
          Taken together, a brand spot that viewers recognise as AI-made risks being liked less and remembered less,
          while a useful message that happens to be generated can still earn the click. For a commercial or brand film,
          that points to briefs where the footage does not have to pass as filmed people (made worlds, animals,
          products, stylised scenes), and to testing the AI cut against your current ads before the media budget goes
          behind it.
        </p>
        <h3>Why are so many companies using AI for ads now?</h3>
        <p>
          Cost and speed, on particular briefs. Progressive shelved &ldquo;Drive Like an Animal&rdquo; in 2024 because
          it did not fit the budget, then made it with AI a year later. Kalshi&apos;s NBA Finals ad cost about USD 2,000
          and took two days. The founder of the studio behind Coca-Cola&apos;s 2025 ad put it at about 20 people, against
          at least 50 for a filmed ad of the same complexity. McDonald&apos;s Netherlands went the other way, with ten
          people working five weeks. What moves the price of one is in{' '}
          <Link href="/guides/ai-commercial-cost">how much an AI commercial costs</Link>, and how {studio} makes them is on{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link>.
        </p>
      </GuideSection>

      <GuideSection eyebrow="For your ad" title="What these cases mean for your own AI commercial">
        <ul>
          <li>
            <strong>Realistic people carry the most risk.</strong> The two harshest reactions, Coca-Cola 2024 and
            McDonald&apos;s 2025, were ads full of generated people. Coca-Cola&apos;s own fix was to show animals,
            Progressive kept to animals and a real voice, and the first drug brands to run AI ads, AstraZeneca and Gilead,
            did the same (see{' '}
            <Link href="/guides/ai-pharma-commercials">AI pharma commercials</Link>).
          </li>
          <li>
            <strong>Sentiment raises the stakes.</strong> Holiday ads from brands people grew up with are judged on warmth.
            Generated footage that looks slightly off reads as cold.
          </li>
          <li>
            <strong>Small brands get judged too.</strong> Grubb&apos;s Pharmacy had no national campaign, and its AI
            imagery still ended in a public apology.
          </li>
          <li>
            <strong>Speed is the clearest win.</strong> Kalshi and Popeyes used AI to answer a moment in days.
          </li>
          <li>
            <strong>AI is not automatically cheap.</strong> Ten people for five weeks is a real budget, so price the fixing
            and the review rounds, not only the generation. {priceLine('commercial')}, and what moves the price is in{' '}
            <Link href="/guides/ai-commercial-cost">how much an AI commercial costs</Link>.
          </li>
          <li>
            <strong>Disclose it.</strong> Every ad in the table was covered in the press as an AI ad. Say so yourself first.
          </li>
        </ul>
        <p>
          {PRODUCTION.summary} {studio} boards every shot, reruns the faces, hands and products that fail, and sets logos
          and on-screen text from your brand files. How that works for a commercial is on{' '}
          <Link href="/ai-commercial-production">AI commercial production</Link>, and the checks to run before an ad airs
          are in <Link href="/guides/ai-video-quality-control">AI video quality control</Link>.
        </p>
        <GuideFilm
          id="Zytga7zsShI"
          caption="Keen Footwear spec ad by Ruminate X: a cinematic spec commercial (spec work, not a client ad). 32 seconds."
        />
      </GuideSection>

      <GuideFit
        title={`Why brands hire ${studio} for AI commercials`}
        hire={[
          'A marketing lead whose CEO wants an AI ad and has also seen the Coca-Cola backlash.',
          'A consumer brand that needs a seasonal or topical spot before a shoot could be booked.',
          'A brand manager who wants a cinematic hero spot plus cutdowns for TV, streaming and social, without a location budget.',
          'A pharma or pharmacy marketer whose ad has to clear medical, legal and regulatory review before it airs.',
        ]}
        get={[
          'The script and shot-by-shot boards before anything is generated, so you decide where people appear and how close the camera gets.',
          'Faces, hands and the product given the most generation passes, and every take that fails generated again.',
          'Your real logo, product and on-screen text set in the edit from your brand files.',
          'The cutdowns and aspect ratios TV, streaming and social need, cut from the same spot.',
        ]}
      />

      <GuideFaq faqs={FAQS} />

      <GuideRelated
        links={[
          { href: '/ai-commercial-production', title: 'AI commercial production', note: `How ${studio} makes an AI commercial, and what breaks.` },
          { href: '/guides/ai-commercial-cost', title: 'How much an AI commercial costs', note: 'What moves the price of an AI commercial.' },
          { href: '/ai-brand-film-agency', title: 'AI brand film production', note: 'The Moncler and Toys"R"Us format.' },
          { href: '/ai-corporate-video-production', title: 'AI corporate video production', note: 'About-us and company films, every frame generated.' },
          { href: '/guides/ai-video-quality-control', title: 'AI video quality control', note: 'What to check before an AI ad airs.' },
        ]}
      />

      <GuideCta title="Brief an AI commercial" body="Send the idea, where the ad will run and the date it has to air." />
    </Guide>
  )
}
