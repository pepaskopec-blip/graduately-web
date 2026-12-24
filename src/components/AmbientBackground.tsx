interface AmbientBackgroundProps {
  orbs?: boolean;
}

export function AmbientBackground({ orbs = false }: AmbientBackgroundProps) {
  return (
    <div className="ambient" aria-hidden="true">
      {orbs && (
        <>
          <div className="ambient__orb ambient__orb--1" />
          <div className="ambient__orb ambient__orb--2" />
          <div className="ambient__orb ambient__orb--3" />
          <div className="ambient__noise" />
        </>
      )}
    </div>
  );
}
