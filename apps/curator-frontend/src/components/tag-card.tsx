interface TagCardProps {
  image?: string;
  tag?: string;
  action?: string;
  hasBackground?: boolean;
  tagNameColor?: string;
  imgSize?: number; // in pixels
  radius?: number; // corrected spelling
  asButton?: boolean;
  onClick?: () => void;
}

export default function TagCard({
  image = '/images/spaces-images/Health.png',
  tag = 'Education',
  action = 'Join',
  hasBackground = true,
  tagNameColor = 'text-dark-text',
  imgSize = 12,
  radius = 4,
  asButton = false,
  onClick,
}: TagCardProps) {
  const Wrapper = asButton ? 'button' : 'div';

  return (
    <Wrapper
      type={asButton ? 'button' : undefined}
      onClick={onClick}
      className={`flex flex-row items-center
          w-fit 
          rounded-[10px]
          ${hasBackground ? 'bg-white shadow-[0_0.75rem_1rem_rgba(127,132,159,0.2)] p-2 gap-2' : ' gap-1.5'}
          ${asButton ? 'appearance-none bg-transparent border-none p-0 cursor-pointer' : ''}
        `}
    >
      {/* Icon */}
      <div className={` w-${imgSize} h-${imgSize} rounded-[${radius}px] overflow-hidden shrink-0`}>
        {/* Image overlay */}
        <img src={image} alt={tag} className={'w-full h-full object-cover'} />
      </div>

      {/* Text group */}
      <div className="flex flex-row items-center gap-1">
        <span className={`tag-text ${tagNameColor} text-sm sm:text-base`}>{tag}</span>
        {action && <span className={`tag-text ${tagNameColor} text-sm sm:text-base`}>·</span>}
        {action && <span className="tag-text text-grey-light-text text-sm sm:text-base">{action}</span>}
      </div>
    </Wrapper>
  );
}
