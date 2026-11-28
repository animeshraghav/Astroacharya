import Image from 'next/image';

export default function LogoMark({ size = 40 }) {
  return (
    <Image
      src="/astroacharya_logo.png"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="logo-mark-image"
    />
  );
}
