interface Props {
  src: string;
  title: string;
}

/* Map frame (same frame as before), now showing a Google Maps embed for the selected office */
const ContactMap = ({ src, title }: Props) => {
  return (
    <div className="dark:bg-background-6 bg-ns-oatmeal/70 rounded-[20px] p-2.5">
      <div className="bg-brand-secondary-50 h-[320px] w-full overflow-hidden rounded-2xl md:h-[420px] lg:h-[520px]">
        <iframe
          key={src}
          src={src}
          title={title}
          className="size-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
};

export default ContactMap;
