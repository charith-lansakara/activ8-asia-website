/* Life at Activ8 Asia stories: src/data/life-at-activ8-asia/<slug>.md */

/** Gallery item: an image, or a video (.mp4 / .webm / .mov / .m4v) */
export interface ILifeImage {
  src: string;
  alt?: string; // for a video, used as its accessible title
  poster?: string; // video only: preview image shown before playing
}

export interface ILifeStory {
  slug: string; // = file name
  order?: number; // card order on the Life at Activ8 Asia page (lowest first)
  metaTitle?: string;
  metaDescription?: string;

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
  gallery?: ILifeImage[]; // sub images
}

/** Light version passed to the client grid on the Life at Activ8 Asia page */
export type ILifeCard = Pick<ILifeStory, 'slug' | 'title' | 'tag' | 'excerpt'> & { image: string };
