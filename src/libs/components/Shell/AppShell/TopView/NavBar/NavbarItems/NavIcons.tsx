interface Props {
  InnerIcons?: React.ReactNode;
}

export default function NavIcons({ InnerIcons }: Props) {
  return (
    InnerIcons && (
      <div className="relative box-content flex h-full items-center justify-center pe-2">
        {InnerIcons}
      </div>
    )
  );
}
