import type { CSSProperties } from 'react';

/* ---------------------------------------------------------------------------
 * Client & partner logos, shared by every logo section:
 *   Home (carousel + "Trusted by Teams Worldwide"), Solutions, About Us, Global Presence
 * Files: public/images/clients_and_partners/<id>.<ext>
 *
 * Optional size per logo (4th value):
 *   height   = shown height in px on desktop (80% on mobile). Default 40.
 *   maxWidth = widest the logo can show in px, in the open logo grids. Default 150.
 * In the white tiles (carousels) the same height is applied as a scale (40 = normal,
 * 80 = twice as big), capped so the logo always fits inside its tile.
 * ------------------------------------------------------------------------- */

export interface ClientLogo {
  id: string;
  src: string;
  alt: string;
  width: number; // image width hint for Next.js
  height: number; // image height hint for Next.js
  displayHeight: number;
  displayMaxWidth: number;
}

type LogoSize = { height?: number; maxWidth?: number };

const LOGO_DIR = '/images/clients_and_partners';
const DEFAULT_HEIGHT = 40;
const DEFAULT_MAX_WIDTH = 150;
const MAX_TILE_SCALE = 2; // tiles: never more than twice the normal size

const logo = (id: string, name: string, ext: 'png' | 'webp', size: LogoSize = {}): ClientLogo => ({
  id,
  src: `${LOGO_DIR}/${id}.${ext}`,
  alt: name,
  width: 160,
  height: 60,
  displayHeight: size.height ?? DEFAULT_HEIGHT,
  displayMaxWidth: size.maxWidth ?? DEFAULT_MAX_WIDTH,
});

export const clientLogos: ClientLogo[] = [
  logo('pickme', 'PickMe', 'png'),
  logo('dominos', "Domino's", 'webp'),
  logo('jubilant_foodworks', 'Jubilant FoodWorks', 'webp'),
  logo('3cx', '3CX', 'png'),
  logo('cx360', 'CX360', 'png', { height: 50 }),
  logo('australasian_academy', 'Australasian Academy', 'png'),
  logo('inspire_business_school_logo', 'Inspire Business School', 'png'),
  logo('sf_supplement_factory', 'SF Supplement Factory', 'webp'),
  logo('prime_connect', 'Prime Connect', 'png', { height: 60 }),
  logo('swiftcore', 'SwiftCore', 'png', { height: 60 }),
  logo('prime_path_solutions', 'Prime Path Solutions', 'webp', { height: 60 }),
  logo('capital', 'Capital', 'webp'),
  logo('etisalat', 'Etisalat', 'png', { height: 80 }),
  logo('kc', 'K&C', 'png'),
  logo('mobily', 'Mobily', 'png'),
  logo('zain', 'Zain', 'png'),
  logo('slash', 'Slash', 'png'),
  logo('cyberdeals', 'CyberDeals', 'png'),
  logo('achievers', 'Achievers', 'png'),
  logo('mtd', 'MTD', 'png'),
  logo('angels_and_brats', 'Angels & Brats', 'webp'),
  logo('mondia', 'Mondia', 'png'),
  logo('design_rush', 'DesignRush', 'png'),
  logo('qib_campus', 'QIB Campus', 'png'),
  logo('lnbti', 'LNBTI', 'webp'),
  logo('think_wise', 'Think Wise Consultancy', 'webp'),
  logo('blue_wings', 'Blue Wings', 'webp'),
  logo('alpteq_solutions', 'Alpteq Solutions', 'webp'),
  logo('wise_path_education', 'Wise Path Education', 'webp'),
  logo('foster_reed', 'Foster & Reed', 'webp'),
  logo('uta', 'UTA', 'webp'),
  logo('the_smartphone_shop', 'The Smartphone Shop', 'png'),
  logo('solo', 'SOLO Sri Lankan', 'webp', { height: 80 }),
];

/** CSS variables used by the logo classes: --logo-h, --logo-w (grids) and --logo-scale (tiles) */
export const logoStyle = (client: ClientLogo): CSSProperties =>
  ({
    '--logo-h': `${client.displayHeight}px`,
    '--logo-w': `${client.displayMaxWidth}px`,
    '--logo-scale': Math.min(client.displayHeight / DEFAULT_HEIGHT, MAX_TILE_SCALE),
  }) as CSSProperties;
