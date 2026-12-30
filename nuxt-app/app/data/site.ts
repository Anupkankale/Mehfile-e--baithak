// All page content lives here so sections stay plain templates.

export const site = {
  url: 'https://anupkankale.github.io/Mehfile-e--baithak/',
  phone: '+91 9326869492',
  phoneHref: 'tel:+919326869492',
  phone2: '+91 9821730090',
  phone2Href: 'tel:+919821730090',
  whatsapp: '919326869492',
  email: 'mehfilebaithak@gmail.com',
  instagram: 'https://instagram.com/mehfilebaithak',
  location: 'Kalyan, Maharashtra'
}

export const navLinks = [
  { to: '/about', label: 'About' },
  { to: '/artists', label: 'Artists' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/partner', label: 'Partner' },
  { to: '/contact', label: 'Contact' }
]

export const about = [
  'Mehfil-e-Baithak is a Mumbai-based musical collective born from a simple idea: bringing people together through the magic of music, poetry and shared emotions. What started as a group of friends coming together for weekend jam sessions has grown into a platform celebrating music, art and local talent.',
  'Rooted in the timeless charm of Ghazals, Sufi melodies, Bollywood classics and soulful storytelling, we create experiences that connect generations and turn ordinary evenings into unforgettable memories. From intimate private gatherings to grand auditorium performances, every Mehfil is thoughtfully crafted with music, Shayari, storytelling and moments that stay with you long after the last note.',
  'We believe music has no age, language or boundaries. It simply brings people closer. Because a Mehfil is never complete without its people.'
]

export const purpose = [
  {
    title: 'Our Mission', role: 'हमारा मक़सद', text: [
      'Our mission is to curate soulful musical experiences that bring people together through the power of music, Shayari and storytelling. We aim to provide a platform for talented artists, celebrate India\'s rich musical heritage and make timeless melodies accessible to every generation.',
      'We don\'t just perform music, we create moments, celebrate talent and build a community where everyone feels a part of the Mehfil.'
    ]
  },
  {
    title: 'Our Vision', role: 'हमारा ख़्वाब', text: [
      'To build a platform where music becomes a universal language of connection, bringing people, generations and cultures together. We envision Mehfil-e-Baithak as a celebrated musical and cultural experience that gives emerging artists a stage and revives the beauty of timeless melodies.',
      'Our dream is to take the spirit of a Baithak beyond boundaries, from intimate gatherings to grand stages, creating experiences that people don\'t just attend, but carry in their hearts. Because we believe music has the power to turn strangers into a family.'
    ]
  }
]

export const milestones = [
  { title: 'GRAND AUDITORIUM PERFORMANCE', text: 'Successfully hosted an auditorium show with 800+ attendees, bringing hundreds of music lovers together under one roof.' },
  { title: '1500+ HAPPY FACES', text: 'Created memorable live musical experiences with audiences of 1500+ people, united by melodies and emotions.' },
  { title: 'MUSIC WITH A PURPOSE', text: 'Organised a fundraising initiative to support the development of basic facilities for a school in Palghar.' }
]
export const cuttings = [
  { img: 'press-midday.webp', paper: 'Mid-Day', date: '14 May 2026', title: 'Chai, music, connections', lang: 'en', wide: false },
  { img: 'press-punyanagari.webp', paper: 'Punya Nagri', date: '', title: 'सुरेल संगीताची ‘मेहफिल-ए-बैठक’', lang: 'mr', wide: false },
  { img: 'press-jeevandeep.webp', paper: 'Jeevandeep Varta', date: '30 June 2026', title: 'गझल, शायरी-सुरेल संगीताची ‘मेहफिल-ए-बैठक’', lang: 'mr', wide: true }
]
// Coverage we have no cutting for yet
export const press = ['Dainik Bhaskar', 'Bharat News']

const svg = (d: string) => d
export const elements = [
  { icon: svg('<path d="M4 20c4 0 6-3 6-7s2-9 7-9"/><circle cx="6" cy="18" r="3"/><path d="M17 4l3 2"/>'), hi: 'लाइव गजल', en: 'LIVE GHAZALS', text: 'Timeless classical compositions and acoustic sittings performed by trained vocalists, breathing new life into traditional verse.' },
  { icon: svg('<path d="M5 4h11l3 3v13H5z"/><path d="M8 10h8M8 14h6"/>'), hi: 'शायरी बैठक', en: 'SOULFUL SHAYARI', text: 'Evocative Hindi poetry read under soft candlelight. Beautiful couplets, moving nazms, and storytelling that speak directly to the heart.' },
  { icon: svg('<circle cx="7.5" cy="16.5" r="4.4"/><path d="M10.6 13.4L19 5M16.4 3.2l4.4 4.4"/>'), hi: 'पारंपरिक साज', en: 'ACOUSTIC TONES', text: 'Pure, organic acoustics. Unplugged sitar, bansuri, hand percussion, and classical guitar with no synthetic layers.' },
  { icon: svg('<path d="M12 3c2 3 3 5 3 7a3 3 0 01-6 0c0-2 1-4 3-7z"/><path d="M6 21h12M9 21v-4h6v4"/>'), hi: 'शमां और उजाला', en: 'PREMIUM AMBIENCE', text: 'An escape from the modern hustle. Traditional floor sittings, soft carpets, hanging lanterns, and hundreds of warm flickering candles.' },
  { icon: svg('<circle cx="8" cy="9" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M2 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14.5 15.2c.8-.4 1.6-.6 2.5-.6 2.5 0 4.5 2 4.5 5"/>'), hi: 'रूहानी गुफ़्तगू', en: 'COMMUNITY SITTINGS', text: 'Not a passive show. Share conversation, emotions and genuine heart-to-heart connections with people who feel music as deeply as you do.' },
  { icon: svg('<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>'), hi: 'सुर-संगम', en: 'ARTISTE SYNERGY', text: 'A canvas for master instrumentalists, independent songwriters, and rising shayars. We curate raw talent for fresh textures each evening.' }
]

export const couplets: [string, string][] = [
  ['कुछ महफ़िलें सिर्फ़ सजती नहीं<br>दिलों में बस जाती हैं...', 'SOME EVENINGS DO NOT JUST HAPPEN... THEY RESIDE IN HEARTS'],
  ['सिर्फ़ आवाज़ नहीं<br>एक एहसास है महफ़िल...', 'NOT JUST A VOICE, THE GATHERING IS AN EMOTION'],
  ['वो बात जो लफ़्ज़ों में बयाँ ना हो सके<br>संगीत कह देता है।', 'WHAT WORDS FAIL TO EXPLAIN, MUSIC WHISPERS'],
  ['जहां अजनबी हमसफ़र बनें<br>और सुर यादें बन जाएं।', 'WHERE STRANGERS BECOME FAMILY, AND MUSIC BECOMES A MEMORY']
]
export const marqueeWords = ['ग़ज़ल', 'WAH', 'शायरी', 'SUR', 'बांसुरी', 'TABLA', 'हारमोनियम', 'WAH', 'सूफ़ी', 'SAMA']

export const voices = [
  {
    img: 'rahul.webp', name: 'Rahul Ubale', role: 'Lead Vocalist', roleMr: 'मुख्य गायक',
    instrument: 'आवाज़ • VOCALS', title: 'The Vessel of Poetry',
    text: "Soulful classical ghazals and emotional shayari come to life through the gentle modulations of classical vocal training. Rahul translates Ghalib's written sorrow directly into the listener's soul, carrying raw sentiment in every breath and pause.",
    couplet: 'हज़ारों ख़्वाहिशें ऐसी कि हर ख़्वाहिश पे दम निकले...', poet: 'Mirza Ghalib', philosophy: 'The pause between two emotions.'
  },
  {
    img: 'kedar.webp', name: 'Kedar Ambatkar', role: 'Bansuri Artiste', roleMr: 'बासरी वादक',
    instrument: 'बांसुरी • BANSURI / FLUTE', title: 'The Breath of Longing',
    text: 'The bamboo flute breathes organic air into the sitting. Its notes glide through the silent spaces of the candle-lit room, creating an atmospheric, meditative layer that acts as the wind of the evening, clearing all modern hustles.',
    couplet: 'मन मस्त हुआ तब क्यों बोलै...', poet: 'Kabir', philosophy: 'The breath of the soul.'
  },
  {
    img: 'ashutosh.webp', name: 'Ashutosh Thorat', role: 'Tabla Master', roleMr: 'तबला वादक',
    instrument: 'तबला • TABLA / RHYTHM', title: 'The Emotional Heartbeat',
    text: 'Tabla provides the rhythmic dialogue. With every stroke, Ashutosh sets the emotional heartbeat of the baithak, mirroring the rapid anticipation during a classical crescendo or a deep, slow tempo during reflective shayari.',
    couplet: 'छाप तिलक सब छीनी रे मोसे नैना मिलाइके...', poet: 'Amir Khusrau', philosophy: 'The heartbeat of the baithak.'
  },
  {
    img: 'bhavesh.webp', name: 'Bhavesh Pedgaonkar', role: 'Grand Pianist', roleMr: 'पियानो वादक',
    instrument: 'साज़-ए-सुर • HARMONIUM & PIANO', title: 'The Harmonic Canvas',
    text: 'Piano and harmonium map the pitch coordinates. Bhavesh wraps the traditional classical ghazals in rich acoustic backing layers, building structural bridges between historical ragas and modern cinematic chords.',
    couplet: 'हाथ छूटे भी तो रिश्ते नहीं छूटा करते...', poet: 'Jagjit Singh', philosophy: 'A bridge between silence and sound.'
  },
  {
    img: 'bhushan.webp', name: 'Bhushan More', role: 'Acoustic Guitar', roleMr: 'गिटार वादक',
    instrument: 'तार • ACOUSTIC GUITAR', title: 'The Rhythmic Companion',
    text: 'Acoustic guitar holds the acoustic pulse. The gentle plucking of steel and nylon strings by Bhushan brings a modern chamber-music quality, wrapping the traditional classical melodies in warm, organic folk textures.',
    couplet: 'और भी दुख हैं ज़माने में मोहब्बत के सिवा...', poet: 'Faiz Ahmad Faiz', philosophy: 'Unveiling the hidden frequencies.'
  }
]

export const journey = [
  { time: '2023 · THE CHORDS', title: 'Cozy Balcony', hi: 'सुरीली बालकनी • मैत्र आणि सूर', text: '8 friends. 1 guitar. Unfiltered emotions. It began on an autumn evening with eight friends, an old acoustic guitar, and pure acoustic chords in the background. We spoke in couplets and sang till midnight.' },
  { time: '2024', title: 'Expanding Circle', hi: 'दायरा बढ़ता गया • भावनांचा प्रवास', text: 'Where strangers became companions. Word of mouth carried the aroma of our evenings. We moved to a cozy candle-lit terrace in Kalyan. Strangers began to join, bringing their own stories and shayaris.' },
  { time: '2025', title: 'First Public Baithak', hi: 'पहली सार्वजनिक बैठक • स्वर-मंच', text: 'A beautiful validation of pure feeling. We officially launched Mehfil-E-Baithak as a public movement. In partnership with intimate spaces, we hosted our first ticketed gathering. It sold out in just under four hours.' },
  { time: '2026', title: 'Intimate Auditoriums', hi: 'अंतरंग सभागृह • मनाचे सूर', text: 'A growing community bound by poetry and strings. Today, we curate soulful candle-lit musical sittings across premium venues in Kalyan and Dombivli. While the spaces are larger, the heart remains as intimate as that first balcony.' }
]

export const galleryFilters = ['all', 'events', 'audience', 'artists', 'backstage', 'moments'] as const
export type GalleryFilter = typeof galleryFilters[number]
export const gallery: { img: string, cat: Exclude<GalleryFilter, 'all'>, title: string, text: string }[] = [
  { img: 'stageteam.webp', cat: 'events', title: 'The Stage Team Bow', text: 'The entire Mehfil-E-Baithak team bowing after a sold-out acoustic concert under deep red spotlights.' },
  { img: 'rahul.webp', cat: 'artists', title: 'Lost in the Melody', text: 'Rahul, our lead vocalist, losing himself in the deep ragas of a classical ghazal under a warm spotlight.' },
  { img: 'public_crowd.webp', cat: 'audience', title: 'An Intimate Connection', text: 'Classical music lovers sitting close together on floor rugs under the warm candlelight in Kalyan.' },
  { img: 'bhushan.webp', cat: 'backstage', title: 'Plucking the Strings', text: 'Bhushan fine-tuning the chords of his acoustic guitar backstage minutes before the baithak starts.' },
  { img: 'public.webp', cat: 'moments', title: 'Sharing Chords and Emotions', text: 'Cozy crowd conversations. Strangers sharing smiles and warm emotions during the acoustic melodies.' },
  { img: 'kedar.webp', cat: 'artists', title: 'Blowing the Wind of Longing', text: 'Kedar casting a spell of absolute silence over the room with the warm, breathing notes of his bansuri.' }
]

export const featuredEvent = {
  name: 'Page 2 × Mehfil-e Baithak · Pre-Diwali Night',
  tagline: 'A curated pre-Diwali evening of ghazals, Bollywood and a DJ finale.',
  startISO: '2026-11-06T20:00+05:30',
  endISO: '2026-11-06T23:00+05:30',
  date: 'Friday, 6 November 2026',
  time: '8:00 PM onwards · 3 hours',
  timeNote: 'Timings to be finalised',
  venue: 'Page 2, Thakurli',
  format: 'Music & DJ Night',
  price: 499,
  priceNote: 'Per person · food not included in entry',
  badges: ['Maximum 25 Guests', 'Curated Guest List'],
  note: 'An intimate, premium, carefully curated evening rather than a large-scale party.',
  cta: 'Register Interest',
  ctaMessage: 'Hi, I want to register for the Pre-Diwali Night at Page 2, 6 November',
  segments: [
    { title: 'MEHFIL-E BAITHAK', text: 'A peaceful, intimate musical experience featuring ghazals.' },
    { title: 'BOLLYWOOD NIGHT', text: 'For Bollywood music lovers and sing-along moments.' },
    { title: 'DJ NIGHT', text: 'Ending the evening on an upbeat note with a DJ session.' }
  ]
}

export const numbers = [
  { value: 8, hi: '८+ महफ़िल', label: 'MEHFILS HOSTED' },
  { value: 1500, hi: '१५००+ हमसफ़र', label: 'HAPPY FACES' },
  { value: 7, hi: '७+ कलाकार', label: 'ARTISTS FEATURED' }
]

export const privateCurations = [
  { title: 'HOME SITTINGS (निजी बैठक)', text: 'Balconies, cozy living rooms, or terraces transformed under candles.' },
  { title: 'CORPORATE EVENINGS (कॉर्पोरेट संवाद)', text: 'Pure unplugged chamber music sittings to deeply connect teams.' },
  { title: 'SPIRITUAL GATHERINGS (रूहानी कव्वाली)', text: 'Meditative Sufi, Kabir, and ghazal sittings centered on inner peace.' }
]

export const team = [
  { name: 'Avinash AP', role: 'FOUNDER & CURATOR', text: 'The vision behind Mehfil-E-Baithak, creating evenings where music, emotions and people come together.' },
  { name: 'Kaustubh K', role: 'GROWTH & BRAND STRATEGIST', text: 'Driving partnerships, audience growth and the creative direction that helps Mehfil reach more hearts.' },
  { name: 'Aditya Sonawane', role: 'EXPERIENCE & OPERATIONS LEAD', text: 'Ensuring every Mehfil runs seamlessly, from planning and logistics to the audience experience.' },
  { name: 'Vikas Patel', role: 'CONTENT HEAD', text: 'Curating high-quality poetic content, coordinating shayari circles, and designing soulful sittings copy.' }
]

export interface Memory { name: string, place: string, text: string }
export const seedMemories: Memory[] = [
  { name: 'Rahul Deshmukh', place: 'Kalyan West', text: "I didn't attend a show. I experienced a feeling that stayed with me for weeks. In a crowded city, it felt like a warm embrace." },
  { name: 'Priyanka Joshi', place: 'Dombivli', text: 'Finding a place where strangers sit on carpets together, share deep emotions, and cry to soulful ghazals is purely magical. Pure sufi vibration.' },
  { name: 'Adnan Sheikh', place: 'Khadakpada', text: 'The acoustic sounds, the candlelight, the complete silence of the room when the shayar reads... it is a premium spiritual experience.' }
]

export const perks = [
  { title: 'BRAND VISIBILITY', text: 'Thoughtful logo and physical placement woven naturally into candle-lit setups without looking corporate.' },
  { title: 'PREMIUM AUDIENCE REACH', text: 'Speak directly to an educated, luxury-oriented local demographic of artists, professionals, and tastemakers.' },
  { title: 'VENUE & EXPERIENCE BRANDING', text: 'Customized experience integration, from tailored setups to sponsoring custom floral sit-ins.' },
  { title: 'SOCIAL MEDIA PROMOTION', text: 'Collaborate via high-production aesthetic reel captures, stories, and posts with our digital community.' }
]
export const partners = ['Kanha by Masala Craft', 'The Brewtique', 'SortMyScene', 'Acoustic Craft', 'Kalyan Arts Union', 'Strings & Chords']
