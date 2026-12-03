"use client";

import Image from "next/image";
import { Trophy } from "lucide-react";
import { useState } from "react";

type AchievementFlipCardProps = {
  description: string;
  photo: string;
  title: string;
};

export default function AchievementFlipCard({
  description,
  photo,
  title,
}: AchievementFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const toggle = () => setIsFlipped((flipped) => !flipped);

  return (
    <div
      aria-label={`${title}. ${isFlipped ? "Show award details" : "Show photo"}`}
      aria-pressed={isFlipped}
      className={`receipt-flip-card${isFlipped ? " is-flipped" : ""}`}
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="receipt-card-inner">
        <article className="receipt-card receipt-card-front">
          <Trophy aria-hidden="true" size={17} />
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
        <div className="receipt-card-back">
          <Image
            alt={`Photo for ${title}`}
            fill
            sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 33vw"
            src={photo}
          />
        </div>
      </div>
    </div>
  );
}
