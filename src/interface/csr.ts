/* CSR & Community stories: src/data/csr/<slug>.md */

export interface ICsrImage {
  src: string;
  alt?: string;
}

export interface ICsrStory {
  slug: string; // = file name
  order?: number; // card order on the CSR page (lowest first)
  metaTitle?: string;
  metaDescription?: string;
  date?: string; // optional, e.g. '2025-11-19' (Article schema datePublished)

  /* Layer 1 card */
  title: string;
  tag: string;
  excerpt: string;
  cardImage?: string; // falls back to `image`

  /* Layer 2 page */
  heading?: string; // falls back to `title`
  highlight?: string; // part of the heading shown in the gradient
  description: string; // paragraphs separated by a blank line
  image: string; // main image
  gallery?: ICsrImage[]; // sub images
}

/** Light version passed to the client grid on the CSR page */
export type ICsrCard = Pick<ICsrStory, 'slug' | 'title' | 'tag' | 'excerpt'> & { image: string };
