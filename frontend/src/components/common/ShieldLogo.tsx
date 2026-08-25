import schoolLogo from "@/imports/image.png";

interface ShieldLogoProps {
  size?: number;
}

export default function ShieldLogo({ size = 64 }: ShieldLogoProps) {
  return (
    <img
      src={schoolLogo}
      alt="Logo Instituto Mixto Secundario Justo José de Urquiza"
      width={size * 2.8}
      height={size}
      style={{ objectFit: "contain", display: "block" }}
    />
  );
}
