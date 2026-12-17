import Image from "next/image";
import { outside } from "@/content/content";
import { onePiecePhoto } from "@/lib/outsidePhotos";
import { AimGame } from "./AimGame";
import { Manga } from "./Manga";
import { Track44 } from "./Track44";
import { RouteNames, WorldMap } from "./WorldMap";

const { items, more } = outside.interests;

/** What I'm into, each as its own little thing: a manga page, a track, a game and a map. */
export function Interests() {
  return (
    <ul className="toys">
      <li className="toy toy-wide">
        {onePiecePhoto ? (
          <div className="toy-photo">
            <Image src={onePiecePhoto} alt={more.animeAlt} fill sizes="(min-width: 1024px) 850px, (min-width: 768px) 58vw, 100vw" />
          </div>
        ) : (
          <Manga />
        )}
        <div className="toy-foot">
          <h4>{items.anime}</h4>
          <p className="label">{more.anime}</p>
        </div>
      </li>
      <li className="toy">
        <Track44 />
        <div className="toy-foot">
          <h4>{items.f1}</h4>
          <p className="label">{more.f1}</p>
        </div>
      </li>
      <li className="toy">
        <AimGame />
      </li>
      <li className="toy toy-wide">
        <WorldMap />
        <div className="toy-foot">
          <h4>{items.geopolitics}</h4>
          <p className="label">
            {more.geopolitics} <RouteNames />
          </p>
        </div>
      </li>
    </ul>
  );
}
