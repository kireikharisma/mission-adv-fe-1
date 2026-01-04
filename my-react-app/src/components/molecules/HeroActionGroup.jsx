import React from "react";
import Button from "../atoms/Button";
import SoundLogo from "../../assets/images/sound-logo.png";
import InfoOutline from "../../assets/images/information-outline.png";

export default function HeroActionGroup() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex gap-4 w-auto]">
        <Button variant="primary">Mulai</Button>
        <Button variant="secondary" icon={InfoOutline}>
          Selengkapnya
        </Button>
        <Button variant="disabled">18+</Button>
      </div>

      <div>
        <Button variant="rounded" icon={SoundLogo} />
      </div>
    </div>
  );
}
