// Alle teksten en gegevens staan hier centraal.
// Iets aanpassen (prijs, workshop, telefoonnummer)? Dan hoef je alleen dit bestand te wijzigen.

import tegeltjes from '../assets/tegeltjes.jpg';
import biddenVrouw from '../assets/bidden_vrouw.jpg';
import klompZeil from '../assets/klomp_zijl.jpg';
import pegdolls from '../assets/pegdolls_veel.jpg';
import europa from '../assets/europa_vlag.jpg';
import leader from '../assets/leader_flevoland_logo.jpg';
import leaderFlevoland from '../assets/leader_flevoland.jpg';
import gemeenteUrk from '../assets/gemeente_urk_vlag.jpg';
import provincie from '../assets/logo-provincie-flevoland.png';

export const contact = {
  adres: 'Urk, Wijk 4-94',
  email: 'info@utussien.nl',
  telefoon: '+31 6 227 027 84',
  telefoonLink: 'tel:+31622702784',
  maps: 'https://www.google.com/maps/search/?api=1&query=Wijk+4+94+Urk',
};

export const socials = [
  { label: 'Instagram Ut Ussien', href: 'https://www.instagram.com/utussien/', icon: 'instagram' },
  { label: 'Instagram Janneke Kunst in Opdracht', href: 'https://www.instagram.com/jannekevanslootenkunstopdracht/', icon: 'instagram' },
  { label: 'Facebook Ut Ussien', href: 'https://www.facebook.com/utussien', icon: 'facebook' },
  { label: 'Facebook Janneke Kunst in Opdracht', href: 'https://www.facebook.com/jannekevsl', icon: 'facebook' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCMsQtfJK4JpxDfNvp6TElsA', icon: 'youtube' },
] as const;

export const prijzen = [
  { label: 'Tot 2 jaar', prijs: 'Gratis' },
  { label: 'Tot 12 jaar', prijs: '€ 2,50' },
  { label: 'Vanaf 12 jaar', prijs: '€ 4,00' },
];

export const workshops = [
  {
    titel: 'Urker workshops',
    image: tegeltjes,
    alt: 'Beschilderde tegeltjes met Urker motieven',
    items: [
      'Sleutelhangers beschilderen of knopen',
      'Schilderen van Urker tafereeltjes',
      'Tegeltjes beschilderen of stippen',
      'Gewoen een vissien eeten: zelf je vis schoonmaken, bakken en natuurlijk opeten',
      'Netten breien/boeten (hier zijn ook lessen in te volgen)',
      'Een klomp met een zeiltje (erg populair bij de kinderen)',
      'Laat je op de originele manier aankleden in Urker klederdracht en loop gezellig een rondje Urk',
    ],
  },
  {
    titel: 'Workshops met een boodschap',
    image: biddenVrouw,
    alt: 'Schilderij van een biddende vrouw in klederdracht',
    items: ['Schilderen', 'Biblejournaling', 'Handlettering', 'Tegeltje met tekst'],
    noot: 'Deze workshops worden gegeven naar aanleiding van een bepaalde Bijbeltekst en zijn eventueel met Bijbelstudie.',
  },
  {
    titel: 'Kunst voor kids',
    image: klompZeil,
    alt: 'Klompje met een zeiltje, gemaakt door kinderen',
    intro:
      'Tekenen op Urk: in 10 lessen leren kinderen stap voor stap beter tekenen, met een eigen tekenboek van Janneke. Ook zijn er kant-en-klare kunst- en knutselpakketjes, bijvoorbeeld voor kinderfeestjes.',
    items: ['Klomp met zeiltje', 'Poppetje beschilderen', 'Schilderen', 'Tekenen'],
    noot: 'Heb je zelf een leuk idee? Wij denken graag met je mee.',
  },
  {
    titel: 'Meer workshops',
    image: pegdolls,
    alt: 'Een rij beschilderde houten pegdolls',
    items: ['Handlettering 2.0', 'Schilderen op doek', 'Pegdolls/houten poppetjes beschilderen', 'Aquarellen', 'Tekenen'],
    noot: 'Deze workshops zijn altijd mogelijk.',
  },
];

export const subsidies = [
  { titel: 'Europa', logo: europa, tekst: 'Europees Landbouwfonds voor Plattelandsontwikkeling: Europa investeert in zijn platteland.' },
  { titel: 'LEADER', logo: leader, tekst: 'Onderdeel van het Europese subsidieprogramma voor plattelandsontwikkeling. Stimuleert de plattelandseconomie sinds 1990.' },
  { titel: 'LEADER Flevoland', logo: leaderFlevoland, tekst: 'Helpt nieuwe projecten op het platteland van Flevoland realiseren, met focus op economische, ecologische en sociale innovatie.' },
  { titel: 'Gemeente Urk', logo: gemeenteUrk, tekst: 'Gemeente Urk heeft meegeholpen om dit project te realiseren.' },
  { titel: 'Beleving Urker klederdracht', logo: provincie, tekst: 'Mede mogelijk gemaakt door provincie Flevoland.' },
];
