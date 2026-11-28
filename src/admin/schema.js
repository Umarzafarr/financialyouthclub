// Describes every editable part of the site for the manager portal.
// Field types: text, textarea, markdown, lines (one item per line), image, url, list, object

const person = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'role', label: 'Title / role', type: 'text' },
  { key: 'photo', label: 'Photo', type: 'image' },
  { key: 'bio', label: 'Short intro (optional)', type: 'textarea' },
  { key: 'credentials', label: 'Credentials (one per line)', type: 'lines' },
  { key: 'linkedin', label: 'LinkedIn URL', type: 'url' },
]

export const SECTIONS = [
  {
    id: 'site', label: 'Site settings', icon: '⚙', path: ['site'], type: 'object',
    help: 'Global details used in the header, footer and buttons across the site.',
    fields: [
      { key: 'name', label: 'Organisation name', type: 'text' },
      { key: 'motto', label: 'Title-page motto (use " — " to split headline and subline)', type: 'textarea' },
      { key: 'heroImage', label: 'Homepage hero image', type: 'image' },
      { key: 'email', label: 'Contact email', type: 'text' },
      { key: 'instagram', label: 'Instagram URL', type: 'url' },
      { key: 'linkedin', label: 'LinkedIn URL', type: 'url' },
      { key: 'whatsapp', label: 'WhatsApp community link (Join us button)', type: 'url' },
      { key: 'discord', label: 'Discord invite', type: 'url' },
      { key: 'youtube', label: 'YouTube channel', type: 'url' },
      { key: 'linktree', label: 'Linktree URL', type: 'url' },
      { key: 'articlesHighlight', label: 'Instagram articles archive (highlight link)', type: 'url' },
      { key: 'location', label: 'Location line (footer)', type: 'text' },
    ],
  },
  {
    id: 'home', label: 'Home / About', icon: '⌂', path: ['home'], type: 'object',
    help: 'The main page: feature cards, About stats and region cards, the Who We Are / Media tabs, Mission, Core Aims, Social Impact, alliances and milestones. The hero headline comes from Site settings.',
    fields: [
      { key: 'welcomeTitle', label: 'Welcome heading', type: 'text' },
      { key: 'whoWeAreLead', label: 'Who We Are — lead sentence', type: 'textarea' },
      { key: 'whoWeAre', label: 'Who We Are — paragraph', type: 'textarea' },
      { key: 'whoWeAreTag', label: 'Who We Are — closing line', type: 'text' },
      { key: 'mission', label: 'Our Mission', type: 'textarea' },
      { key: 'aims', label: 'Our Core Aims', type: 'list', titleKey: 'title', fields: [
        { key: 'title', label: 'Aim', type: 'text' }, { key: 'text', label: 'Description', type: 'textarea' }] },
      { key: 'impactTitle', label: 'Impact heading', type: 'text' },
      { key: 'impact', label: 'Social Impact & Global Goals paragraph', type: 'textarea' },
      { key: 'stats', label: 'Stat boxes', type: 'list', titleKey: 'label', fields: [
        { key: 'value', label: 'Value (e.g. 27 or 5,000+)', type: 'text' }, { key: 'label', label: 'Label', type: 'text' }] },
      { key: 'ecosystemTitle', label: 'Ecosystem heading', type: 'text' },
      { key: 'ecosystem', label: 'What FYC Offers paragraph', type: 'textarea' },
      { key: 'ecosystemPoints', label: 'Ecosystem check-list (one per line)', type: 'lines' },
      { key: 'features', label: 'Feature cards under the hero', type: 'list', titleKey: 'title', subKey: 'text', fields: [
        { key: 'title', label: 'Title', type: 'text' }, { key: 'text', label: 'Text', type: 'textarea' },
        { key: 'style', label: 'Colour', type: 'select', options: ['light', 'sky', 'navy', 'white'] }] },
      { key: 'aboutLead', label: 'About section: sub-line under the heading', type: 'textarea' },
      { key: 'regions', label: 'Region photo cards', type: 'list', titleKey: 'title', subKey: 'chip', fields: [
        { key: 'chip', label: 'Chip (e.g. 11 Countries • 90+ Workshops)', type: 'text' }, { key: 'title', label: 'Title', type: 'text' },
        { key: 'text', label: 'Text', type: 'textarea' }, { key: 'image', label: 'Photo', type: 'image' }] },
      { key: 'mediaLead', label: 'Media & Strategic Alliances tab: paragraph', type: 'textarea' },
      { key: 'institutions', label: 'Global Institution Partners chips (one per line)', type: 'lines' },
      { key: 'alliances', label: 'Strategic alliances (next to the VorexCore card)', type: 'list', titleKey: 'name', subKey: 'role', fields: [
        { key: 'name', label: 'Name', type: 'text' }, { key: 'role', label: 'Label', type: 'text' }, { key: 'text', label: 'Text', type: 'textarea' }, { key: 'url', label: 'Link (optional)', type: 'url' }] },
      { key: 'journeyLead', label: 'Journey: sub-line', type: 'text' },
      { key: 'milestones', label: 'Work history & impact milestones', type: 'list', titleKey: 'year', subKey: 'title', fields: [
        { key: 'year', label: 'Year', type: 'text' }, { key: 'title', label: 'Title', type: 'text' }, { key: 'text', label: 'Text', type: 'textarea' }] },
    ],
  },
  {
    id: 'founder', label: 'Founder', icon: '✦', path: ['founder'], type: 'object',
    help: "The founder's photo, name, title and credentials are edited in Team (first entry).",
    fields: [
      { key: 'ideologyLead', label: "Founder's ideology — headline", type: 'text' },
      { key: 'ideology', label: "Founder's ideology — paragraph", type: 'textarea' },
      { key: 'quote', label: 'Quote', type: 'text' },
      { key: 'featuresIntro', label: 'Keynote & media features — intro', type: 'textarea' },
      { key: 'features', label: 'Keynote & media features', type: 'list', titleKey: 'name', subKey: 'description', fields: [
        { key: 'name', label: 'Platform / organisation', type: 'text' }, { key: 'description', label: 'Feature', type: 'text' }, { key: 'url', label: 'Link (video / post)', type: 'url' }] },
    ],
  },
  { id: 'team', label: 'Team', icon: '◉', path: ['team'], type: 'list', titleKey: 'name', subKey: 'role', help: 'Order here is the order on the site. The first person is shown as the Founder.', fields: person },
  { id: 'advisors', label: 'Advisors', icon: '◎', path: ['advisors'], type: 'list', titleKey: 'name', subKey: 'role', fields: person },
  {
    id: 'speakers', label: 'Expert network', icon: '✸', path: ['speakers'], type: 'list', titleKey: 'name', subKey: 'topic',
    help: 'Guest speakers. Add a YouTube link and the session also appears on the Lectures page.',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'topic', label: 'Session topic', type: 'text' },
      { key: 'photo', label: 'Photo', type: 'image' },
      { key: 'credentials', label: 'Credentials (one per line)', type: 'lines' },
      { key: 'youtube', label: 'YouTube video URL', type: 'url' },
      { key: 'linkedin', label: 'LinkedIn URL', type: 'url' },
      { key: 'instagram', label: 'Instagram post URL', type: 'url' },
    ],
  },
  {
    id: 'lectures', label: 'Lectures', icon: '▶', path: ['lectures'], type: 'list', titleKey: 'title', subKey: 'course',
    help: 'Add a lecture by pasting its YouTube link. Lectures with the same course name are grouped together.',
    fields: [
      { key: 'course', label: 'Course name', type: 'text' },
      { key: 'title', label: 'Lecture title', type: 'text' },
      { key: 'speaker', label: 'Speaker / instructor', type: 'text' },
      { key: 'youtube', label: 'YouTube URL (video or playlist)', type: 'url' },
      { key: 'description', label: 'Description', type: 'textarea' },
    ],
  },
  {
    id: 'programsPage', label: 'Programs page', icon: '◆', path: ['programsPage'], type: 'object',
    help: 'The What We Offer page: one big card per track, each with a filter chip. Blocks inside a track show in order. Block types: cards = light-blue cards; note = yellow note box; people = Hall of Fame; lists = two boxes with check lists; theme = navy theme box; divisions / winners = white cards; modules = course cards; events = partner competition cards.',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'lead', label: 'Sub-line', type: 'textarea' },
      { key: 'tracks', label: 'Tracks', type: 'list', titleKey: 'title', subKey: 'filter', fields: [
        { key: 'id', label: 'Short id (used in links, e.g. summer)', type: 'text' },
        { key: 'filter', label: 'Filter chip label', type: 'text' },
        { key: 'chip', label: 'Banner chip (sky)', type: 'text' },
        { key: 'meta', label: 'Banner chip (e.g. 4 Weeks • Virtual + Onsite)', type: 'text' },
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'image', label: 'Banner photo', type: 'image' },
        { key: 'intro', label: 'Intro paragraph', type: 'textarea' },
        { key: 'stats', label: 'Stats strip', type: 'list', titleKey: 'label', subKey: 'value', fields: [
          { key: 'value', label: 'Value', type: 'text' }, { key: 'label', label: 'Label', type: 'text' }] },
        { key: 'blocks', label: 'Content blocks', type: 'list', titleKey: 'title', subKey: 'type', fields: [
          { key: 'type', label: 'Block type', type: 'select', options: ['cards', 'note', 'people', 'lists', 'theme', 'divisions', 'winners', 'modules', 'events'] },
          { key: 'title', label: 'Heading', type: 'text' },
          { key: 'text', label: 'Text (note / theme text, or a line under the heading)', type: 'textarea' },
          { key: 'items', label: 'Items', type: 'list', titleKey: 'title', subKey: 'tag', fields: [
            { key: 'tag', label: 'Small label / tag / organiser', type: 'text' },
            { key: 'title', label: 'Title / name', type: 'text' },
            { key: 'subtitle', label: 'Sub-line (e.g. Led by…, country • school, word count, sponsor)', type: 'text' },
            { key: 'text', label: 'Text', type: 'textarea' },
            { key: 'bullets', label: 'Bullet points (one per line; "Label: text" shows the label in bold)', type: 'lines' },
            { key: 'link', label: 'Link', type: 'text' },
            { key: 'badge', label: 'Price badge (events only)', type: 'text' }] },
        ] },
        { key: 'cta', label: 'Main button', type: 'object', fields: [
          { key: 'label', label: 'Button text', type: 'text' }, { key: 'url', label: 'Button link', type: 'url' }] },
        { key: 'more', label: 'Link to full details page (e.g. /programs/summer-program)', type: 'text' },
        { key: 'moreLabel', label: 'Full details button text', type: 'text' },
      ] },
    ],
  },
  {
    id: 'impactPage', label: 'Impact page', icon: '♥', path: ['impactPage'], type: 'object',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: 'text' },
      { key: 'title', label: 'Heading', type: 'text' },
      { key: 'lead', label: 'Sub-line', type: 'textarea' },
      { key: 'stats', label: 'Stat boxes', type: 'list', titleKey: 'label', subKey: 'value', fields: [
        { key: 'value', label: 'Value', type: 'text' }, { key: 'label', label: 'Label', type: 'text' }] },
      { key: 'outreachTitle', label: 'Outreach card: title', type: 'text' },
      { key: 'outreachText', label: 'Outreach card: paragraph', type: 'textarea' },
      { key: 'outreachPoints', label: 'Outreach card: check list (one per line)', type: 'lines' },
      { key: 'outreachResult', label: 'Outreach card: result box', type: 'text' },
      { key: 'accessTitle', label: 'Resources card: title', type: 'text' },
      { key: 'accessText', label: 'Resources card: paragraph', type: 'textarea' },
      { key: 'accessItems', label: 'Resources card: boxes', type: 'list', titleKey: 'title', fields: [
        { key: 'title', label: 'Title', type: 'text' }, { key: 'text', label: 'Text', type: 'textarea' }] },
      { key: 'vaultUrl', label: 'Resource Vault link', type: 'url' },
      { key: 'photosTitle', label: 'Photos: heading', type: 'text' },
      { key: 'photosLead', label: 'Photos: sub-line', type: 'textarea' },
      { key: 'photos', label: 'Impact in Action photos', type: 'list', titleKey: 'title', fields: [
        { key: 'image', label: 'Photo', type: 'image' }, { key: 'title', label: 'Title', type: 'text' },
        { key: 'text', label: 'Text', type: 'textarea' }, { key: 'url', label: 'Instagram post link', type: 'url' }] },
    ],
  },
  {
    id: 'teamPage', label: 'Team page text', icon: '◉', path: ['teamPage'], type: 'object',
    fields: [
      { key: 'speakersEyebrow', label: 'Speakers: small label', type: 'text' },
      { key: 'speakersTitle', label: 'Speakers: heading', type: 'text' },
      { key: 'speakersLead', label: 'Speakers: sub-line', type: 'textarea' },
      { key: 'orgsTitle', label: 'Mentor organisations: title', type: 'text' },
    ],
  },
  {
    id: 'mentorOrgs', label: 'Mentor organisations', icon: '▤', path: ['mentorOrgs'], type: 'list', titleKey: 'name', thumbKey: 'logo',
    help: 'Shown in the sliding row under the speakers. Upload a logo to replace the coloured initials badge.',
    fields: [{ key: 'name', label: 'Name', type: 'text' }, { key: 'logo', label: 'Logo (optional)', type: 'image' }],
  },
  {
    id: 'articlesPage', label: 'Articles page text', icon: '✎', path: ['articlesPage'], type: 'object',
    fields: [{ key: 'eyebrow', label: 'Small label', type: 'text' }, { key: 'title', label: 'Heading', type: 'text' }, { key: 'lead', label: 'Sub-line', type: 'textarea' }],
  },
  {
    id: 'programs', label: 'Program detail pages', icon: '◆', path: ['programs'], type: 'list', titleKey: 'name', subKey: 'tagline',
    fields: [
      { key: 'name', label: 'Program name', type: 'text' },
      { key: 'slug', label: 'URL slug (e.g. summer-program)', type: 'text' },
      { key: 'tagline', label: 'Tagline', type: 'textarea' },
      { key: 'meta', label: 'Tags (one per line, e.g. 4 Weeks)', type: 'lines' },
      { key: 'cover', label: 'Cover image', type: 'image' },
      { key: 'body', label: 'Full program details', type: 'markdown' },
      { key: 'stats', label: 'Stats', type: 'list', titleKey: 'label', fields: [
        { key: 'value', label: 'Value', type: 'text' }, { key: 'label', label: 'Label', type: 'text' }] },
      { key: 'hallOfFame', label: 'Hall of Fame / winners', type: 'list', titleKey: 'name', subKey: 'year', fields: [
        { key: 'year', label: 'Year', type: 'text' }, { key: 'name', label: 'Name', type: 'text' }, { key: 'country', label: 'Country', type: 'text' },
        { key: 'school', label: 'School / note', type: 'text' }, { key: 'linkedin', label: 'LinkedIn URL', type: 'url' }, { key: 'post', label: 'Instagram post URL', type: 'url' }] },
      { key: 'note', label: 'Note under Hall of Fame', type: 'text' },
      { key: 'cta', label: 'Call-to-action button', type: 'object', fields: [
        { key: 'label', label: 'Button text', type: 'text' }, { key: 'url', label: 'Button link', type: 'url' }] },
    ],
  },
  {
    id: 'offerings', label: 'Other offerings', icon: '▣', path: ['offerings'], type: 'list', titleKey: 'name',
    fields: [{ key: 'name', label: 'Name', type: 'text' }, { key: 'description', label: 'Description', type: 'textarea' }, { key: 'link', label: 'Link (e.g. /lectures)', type: 'text' }],
  },
  {
    id: 'articles', label: 'Articles', icon: '✎', path: ['articles'], type: 'list', titleKey: 'title', subKey: 'credits',
    help: 'The last article in the list is featured first on the Articles page. Write the body in Markdown (## for headings, - for bullets, **bold**).',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'slug', label: 'URL slug', type: 'text' },
      { key: 'series', label: 'Series', type: 'text' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'authors', label: 'Authors (one per line)', type: 'lines' },
      { key: 'credits', label: 'Credits line (writer, editor, reviewer)', type: 'text' },
      { key: 'date', label: 'Date', type: 'text' },
      { key: 'cover', label: 'Cover image', type: 'image' },
      { key: 'excerpt', label: 'Short summary', type: 'textarea' },
      { key: 'body', label: 'Article body', type: 'markdown' },
    ],
  },
  {
    id: 'partners', label: 'Partners', icon: '⚭', path: ['partners'], type: 'list', titleKey: 'name', subKey: 'category',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'category', label: 'Category', type: 'select', options: ['Finance & Wealth Building', 'Research & Academic', 'Media & Community'] },
      { key: 'description', label: 'About the organisation', type: 'textarea' },
      { key: 'tag', label: 'Coloured label (e.g. Gamified Financial EdTech)', type: 'text' },
      { key: 'logo', label: 'Logo (optional, used in the home slideshow)', type: 'image' },
      { key: 'url', label: 'Website', type: 'url' },
    ],
  },
  {
    id: 'techPartner', label: 'Technology partner', icon: '⌘', path: ['techPartner'], type: 'object',
    fields: [{ key: 'name', label: 'Name', type: 'text' }, { key: 'label', label: 'Label', type: 'text' }, { key: 'description', label: 'About', type: 'textarea' }, { key: 'url', label: 'Link', type: 'url' }],
  },
  {
    id: 'events', label: 'Partner events (old list)', icon: '◷', path: ['events'], type: 'list', titleKey: 'name', subKey: 'host',
    fields: [{ key: 'name', label: 'Event', type: 'text' }, { key: 'host', label: 'Hosted by', type: 'text' }, { key: 'role', label: 'FYC role', type: 'text' }, { key: 'body', label: 'Details', type: 'markdown' }, { key: 'url', label: 'Registration link', type: 'url' }],
  },
  {
    id: 'timeline', label: 'Timeline', icon: '↧', path: ['timeline'], type: 'list', titleKey: 'year',
    fields: [{ key: 'year', label: 'Year', type: 'text' }, { key: 'items', label: 'Milestones (one per line)', type: 'lines' }],
  },
  {
    id: 'expansion', label: 'Countries', icon: '◍', path: ['expansion'], type: 'object',
    fields: [
      { key: 'continents', label: 'Continents', type: 'list', titleKey: 'name', fields: [{ key: 'name', label: 'Continent', type: 'text' }, { key: 'count', label: 'Countries', type: 'number' }] },
      { key: 'countries', label: 'Countries reached (one per line)', type: 'lines' },
    ],
  },
  {
    id: 'gallery', label: 'Photo gallery', icon: '▦', path: ['gallery'], type: 'list', titleKey: 'caption', thumbKey: 'src',
    fields: [{ key: 'src', label: 'Photo', type: 'image' }, { key: 'caption', label: 'Caption', type: 'text' }],
  },
]
