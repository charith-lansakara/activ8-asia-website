import RevealAnimation from '../animation/RevealAnimation';

const Heading = () => {
  return (
    <div className="mb-14 space-y-3 text-center md:mb-[70px]">
      <RevealAnimation delay={0.2}>
        <h1 className="text-secondary text-heading-5 sm:text-heading-4 md:text-heading-3 xl:text-heading-2">
          BPO &amp; outsourcing <span className="text-brand-cta inline-block">news &amp; insights</span>
        </h1>
      </RevealAnimation>
      <RevealAnimation delay={0.3}>
        <p className="text-secondary/70 mx-auto max-w-[738px]">
          Practical guidance on outsourcing, customer experience, AI and managed operations, from the people who
          deliver it every day at Activ8 Asia.
        </p>
      </RevealAnimation>
    </div>
  );
};

export default Heading;
