import React from "react";
import Button from "../atoms/Button";
import SoundLogo from "../../assets/images/sound-logo.png";
import InfoOutline from "../../assets/images/information-outline.png";

export default function HeroActionGroup() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Mulai</Button>
      <Button variant="secondary" icon={InfoOutline}>
        Selengkapnya
      </Button>
      <Button variant="disabled">18+</Button>

      <Button variant="rounded" icon={SoundLogo} />
    </div>
  );
}
