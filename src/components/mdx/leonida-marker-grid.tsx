import Image from "next/image";
import beachUmbrella from "@/assets/leonida-marketing/miami/beach-umbrella.png";
import billboardOne from "@/assets/leonida-marketing/miami/billboard-1.png";
import billboardTwo from "@/assets/leonida-marketing/miami/billboard-2.png";
import billboardThree from "@/assets/leonida-marketing/miami/billboard-3.png";
import biscayneMural from "@/assets/leonida-marketing/miami/biscayne-mural.png";
import blimp from "@/assets/leonida-marketing/miami/blimp.png";
import boat from "@/assets/leonida-marketing/miami/boat.png";
import burgerShot from "@/assets/leonida-marketing/miami/burgershot.png";
import carOne from "@/assets/leonida-marketing/miami/car-1.png";
import carTwo from "@/assets/leonida-marketing/miami/car-2.png";
import carThree from "@/assets/leonida-marketing/miami/car-3.png";
import carFour from "@/assets/leonida-marketing/miami/car-4.png";
import carFive from "@/assets/leonida-marketing/miami/car-5.png";
import carSix from "@/assets/leonida-marketing/miami/car-6.png";
import manateesCar from "@/assets/leonida-marketing/miami/car-manatees.png";
import cluckinBell from "@/assets/leonida-marketing/miami/cluckin-bell.png";
import dixBillboard from "@/assets/leonida-marketing/miami/dix-billboard.png";
import golfCart from "@/assets/leonida-marketing/miami/golf-cart.png";
import juiceLooseBillboard from "@/assets/leonida-marketing/miami/juice-loose-billboard.png";
import kaseyaCenter from "@/assets/leonida-marketing/miami/kaseya-center.png";
import lampPost from "@/assets/leonida-marketing/miami/lamp-post.png";
import maccaBillboard from "@/assets/leonida-marketing/miami/macca-billboard.png";
import metrorail from "@/assets/leonida-marketing/miami/metrorail.png";
import plane from "@/assets/leonida-marketing/miami/plane.png";
import taxi from "@/assets/leonida-marketing/miami/taxi.png";
import weazelNewsVan from "@/assets/leonida-marketing/miami/weazel-news-van.png";
import wynwoodMural from "@/assets/leonida-marketing/miami/wynwood-mural.png";
import newYorkBillboard from "@/assets/leonida-marketing/nyc/billboard.png";
import brooklynMural from "@/assets/leonida-marketing/nyc/brooklyn-mural.png";
import newYorkBus from "@/assets/leonida-marketing/nyc/bus-1.png";
import chicagoBusOne from "@/assets/leonida-marketing/chicago/bus-1.png";
import chicagoBusTwo from "@/assets/leonida-marketing/chicago/bus-2.png";
import chicagoBusThree from "@/assets/leonida-marketing/chicago/bus-3.png";
import hollywoodMural from "@/assets/leonida-marketing/los-angeles/hollywood-mural.png";
import parisKiosk from "@/assets/leonida-marketing/paris/kiosk.png";
import parisSkyscraper from "@/assets/leonida-marketing/paris/skyscrapper.png";

const markers = [
  { id: "miami-beach-umbrella", src: beachUmbrella, alt: "GTA VI beach umbrellas in Miami" },
  { id: "miami-billboard-1", src: billboardOne, alt: "Even Keel billboard in Miami" },
  { id: "miami-billboard-2", src: billboardTwo, alt: "Go topless billboard in Miami" },
  { id: "miami-billboard-3", src: billboardThree, alt: "Character billboard in Miami" },
  { id: "miami-biscayne-mural", src: biscayneMural, alt: "GTA VI mural on a Biscayne building in Miami" },
  { id: "miami-blimp", src: blimp, alt: "Vice City blimp in Miami" },
  { id: "miami-boat", src: boat, alt: "The Vault boat in Miami" },
  { id: "miami-burgershot", src: burgerShot, alt: "Burger Shot sign in Miami" },
  { id: "miami-car-1", src: carOne, alt: "Blue and pink sports car in Miami" },
  { id: "miami-car-2", src: carTwo, alt: "Police sports car in Miami" },
  { id: "miami-car-3", src: carThree, alt: "Orange sports car in Miami" },
  { id: "miami-car-4", src: carFour, alt: "Sports car with a pink and blue wrap in Miami" },
  { id: "miami-car-5", src: carFive, alt: "Green convertible in Miami" },
  { id: "miami-car-6", src: carSix, alt: "Teal lowrider in Miami" },
  { id: "miami-car-manatees", src: manateesCar, alt: "Vice City Manatees car in Miami" },
  { id: "miami-cluckin-bell", src: cluckinBell, alt: "Cluckin' Bell sign in Miami" },
  { id: "miami-dix-billboard", src: dixBillboard, alt: "Dix billboard on a building in Miami" },
  { id: "miami-golf-cart", src: golfCart, alt: "Vice City shuttle cart in Miami" },
  { id: "miami-juice-loose-billboard", src: juiceLooseBillboard, alt: "Juice Loose billboard in Miami" },
  { id: "miami-kaseya-center", src: kaseyaCenter, alt: "GTA VI branding on the Kaseya Center in Miami" },
  { id: "miami-lamp-post", src: lampPost, alt: "GTA VI and Vice City banners on a Miami lamp post" },
  { id: "miami-macca-billboard", src: maccaBillboard, alt: "Macca billboard in Miami" },
  { id: "miami-metrorail", src: metrorail, alt: "GTA VI colors on Miami Metrorail pillars" },
  { id: "miami-plane", src: plane, alt: "Plane towing a Ninetynine banner over Miami" },
  { id: "miami-taxi", src: taxi, alt: "Vice City taxi in Miami" },
  { id: "miami-weazel-news-van", src: weazelNewsVan, alt: "Weazel News van in Miami" },
  { id: "miami-wynwood-mural", src: wynwoodMural, alt: "Vice City graffiti mural in Wynwood, Miami" },
  { id: "nyc-billboard", src: newYorkBillboard, alt: "GTA VI billboard in New York" },
  { id: "nyc-brooklyn-mural", src: brooklynMural, alt: "GTA VI mural in Brooklyn, New York" },
  { id: "nyc-bus-1", src: newYorkBus, alt: "GTA VI double-decker bus in New York" },
  { id: "chicago-bus-1", src: chicagoBusOne, alt: "GTA VI double-decker bus in Chicago" },
  { id: "chicago-bus-2", src: chicagoBusTwo, alt: "Pink GTA VI bus in Chicago" },
  { id: "chicago-bus-3", src: chicagoBusThree, alt: "I love Vice City bus in Chicago" },
  { id: "los-angeles-hollywood-mural", src: hollywoodMural, alt: "GTA VI mural on a Hollywood building in Los Angeles" },
  { id: "paris-kiosk", src: parisKiosk, alt: "Love Fist kiosk in Paris" },
  { id: "paris-skyscrapper", src: parisSkyscraper, alt: "GTA VI billboard on a tall building in Paris" },
];

export function LeonidaMarkerGrid() {
  return (
    <figure className="not-prose my-6">
      <div className="grid grid-cols-4 gap-2 rounded-xl border border-border bg-muted/30 p-3 sm:grid-cols-6 sm:p-4">
        {markers.map(({ id, src, alt }) => (
          <div key={id} className="flex h-16 items-center justify-center p-1">
            <Image
              src={src}
              alt={`Illustrated map marker: ${alt}`}
              sizes="(min-width: 640px) 80px, 20vw"
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
        Illustrated map markers from Miami, New York, Chicago, Los Angeles, and Paris.
      </figcaption>
    </figure>
  );
}
