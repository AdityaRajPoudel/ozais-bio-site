// src/components/Restaurants.jsx
import sliceraLogo from "../assets/slicera.jpeg";
import artigianaLogo from "../assets/artigiana.jpeg";
import hemcoLogo from "../assets/hemco.jpeg";

const places = [
  {
    name: "Sliceria",
    role: "Roman-style slices · kitchen lead & menu development",
    description:
      "Focused on Roman-style tray pizzas, service flow, and menu ideas built around quality toppings.",
    logo: sliceraLogo,
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Sliceria+Pizza+Canberra",
  },
  {
    name: "Pizza Artigiana",
    role: "Artisan wood fired pizzas · dough & oven specialist",
    description:
      "Hands-on with dough timelines, firing schedules, and maintaining consistency across busy services.",
    logo: artigianaLogo,
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Pizza+Artigiana+Canberra",
  },
  {
    name: "HEM & Co Pizza",
    role: "Event chef · Mother's Day menu & specialty pizzas",
    description:
      "Designed and cooked limited-run menus for events and pop-ups, including specialty Mother’s Day services.",
    logo: hemcoLogo,
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=HEM+%26+Co+Pizza+Canberra",
  },
];

export default function Restaurants() {
  return (
    <section className="card section-tilt reveal">
      <h2 className="section-title">Places I’ve Cooked</h2>

      <div className="restaurants-list">
        {places.map((place) => (
          <article key={place.name} className="restaurant-card">
            <img
              src={place.logo}
              alt={place.name}
              className="logo-image restaurant-logo"
            />

            <div className="restaurant-text">
              <h3 className="restaurant-title">{place.name}</h3>
              <p className="restaurant-role">{place.role}</p>
              <p className="restaurant-desc">{place.description}</p>
              <a
                href={place.mapLink}
                target="_blank"
                rel="noreferrer"
                className="map-link"
              >
                📍 View on map
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
