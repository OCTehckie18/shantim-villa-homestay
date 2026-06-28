import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata = {
  title: "Rooms & Villa — Shantim Villa Homestay",
  description: "Explore our fully furnished 4BHK AC villa in Guwahati. 4 spacious bedrooms, 3 bathrooms, 7 beds, accommodating up to 8 guests. ₹8,000/night.",
};

const rooms = [
  {
    name: "Complete Villa",
    subtitle: "The full Shantim Villa experience",
    image: "/images/main-entrance-view.jpeg",
    desc: "Book the entire 4BHK villa for your family, group, or event. Enjoy complete privacy with 4 bedrooms, 3 bathrooms, a fully equipped kitchen, and a spacious living and dining area — all exclusively yours.",
    guests: "Up to 8 Guests",
    beds: "7 Beds",
    baths: "3 Bathrooms",
    amenities: ["AC", "Free WiFi", "Smart TV", "Kitchen Access", "Free Parking", "24/7 Support"],
    price: "₹8,000",
    priceNote: "10% off multi-night bookings",
    featured: true,
  },
  {
    name: "Master Bedroom",
    subtitle: "Spacious & comfortable",
    image: "/images/room-view-2.jpeg",
    desc: "A spacious air-conditioned room with a comfortable double bed, seating area, ceiling fan, and ample natural light. Features an attached bathroom and wardrobe space.",
    guests: "Up to 2 Guests",
    beds: "1 Double Bed",
    baths: "Attached Bathroom",
    amenities: ["AC", "Free WiFi", "Ceiling Fan", "Wardrobe", "Seating Area"],
    price: "Included",
    priceNote: "Part of full villa booking",
  },
  {
    name: "Deluxe Bedroom",
    subtitle: "Premium comfort with attached bath",
    image: "/images/room-view-4.jpeg",
    desc: "A beautifully appointed premium bedroom offering an elegant stay. Features a comfortable double bed, modern decor, ample natural light, and the added convenience of an attached bathroom.",
    guests: "Up to 2 Guests",
    beds: "1 Double Bed",
    baths: "Attached Bathroom",
    amenities: ["AC", "Free WiFi", "Attached Bath", "Wardrobe", "Natural Light"],
    price: "Included",
    priceNote: "Part of full villa booking",
    specialBadge: "Attached Bath",
  },
  {
    name: "Family Bedroom",
    subtitle: "Bright & spacious",
    image: "/images/room-view-3.jpeg",
    desc: "A bright and airy bedroom that offers extra space. Perfectly suited for couples or family members, ensuring a comfortable stay with modern amenities.",
    guests: "Up to 2 Guests",
    beds: "1 Double Bed",
    baths: "Shared Bathroom",
    amenities: ["AC", "Free WiFi", "Ceiling Fan", "Wardrobe", "Natural Light"],
    price: "Included",
    priceNote: "Part of full villa booking",
  },
  {
    name: "Standard Bedroom",
    subtitle: "Cozy & welcoming",
    image: "/images/room-nonac.jpeg",
    desc: "A well-furnished standard room providing a peaceful retreat. Features comfortable bedding and essential amenities for a restful night.",
    guests: "Up to 2 Guests",
    beds: "1 Double Bed",
    baths: "Shared Bathroom",
    amenities: ["Free WiFi", "Ceiling Fan", "Wardrobe", "Natural Light"],
    price: "Included",
    priceNote: "Part of full villa booking",
  },
  {
    name: "Living Room",
    subtitle: "Comfortable gathering space",
    image: "/images/living.jpeg",
    desc: "A spacious living area perfect for relaxing with family or group activities. Features plush seating and a smart TV for entertainment.",
    guests: "Common Area",
    beds: "N/A",
    baths: "N/A",
    amenities: ["Smart TV", "Air Conditioning", "Comfortable Seating", "Free WiFi"],
    price: "Included",
    priceNote: "Available to all guests",
  },
  {
    name: "Kitchen & Dining",
    subtitle: "Fully equipped for your needs",
    image: "/images/kitchen.jpeg",
    desc: "A modern, fully equipped kitchen available for all your culinary needs. Features a stove, refrigerator, cookware, and a comfortable dining space.",
    guests: "Common Area",
    beds: "N/A",
    baths: "N/A",
    amenities: ["Stove", "Refrigerator", "Cookware", "Dining Table"],
    price: "Included",
    priceNote: "Available to all guests",
  },
  {
    name: "Modern Bathrooms",
    subtitle: "Clean & hygienic",
    image: "/images/toilet-w-bathtub.jpeg",
    desc: "Three clean and well-maintained bathrooms featuring modern western fittings and a relaxing bathtub for your comfort.",
    guests: "Common Area",
    beds: "N/A",
    baths: "3 Bathrooms",
    amenities: ["Western Toilet", "Bathtub", "Hot Water", "Fresh Towels"],
    price: "Included",
    priceNote: "Available to all guests",
  }
];

export default function RoomsPage() {
  return (
    <>
      <section className="page-banner">
        <h1>Our Villa & Rooms</h1>
        <p>Discover our well-appointed accommodations designed for your comfort and convenience.</p>
      </section>

      <section className={`section ${styles.roomsSection}`}>
        <div className="container">
          {rooms.map((room, i) => (
            <div key={i} className={`${styles.roomCard} ${room.featured ? styles.roomCardFeatured : ""}`}>
              <div className={styles.roomImageWrap}>
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {room.featured && <span className={styles.featuredBadge}>Recommended</span>}
                {room.specialBadge && <span className={styles.specialBadge}>{room.specialBadge}</span>}
              </div>

              <div className={styles.roomDetails}>
                <h2 className={styles.roomName}>{room.name}</h2>
                <p className={styles.roomSubtitle}>{room.subtitle}</p>
                <p className={styles.roomDesc}>{room.desc}</p>

                <div className={styles.roomMeta}>
                  <span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                    {room.guests}
                  </span>
                  <span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 12h20"/></svg>
                    {room.beds}
                  </span>
                  <span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6"/></svg>
                    {room.baths}
                  </span>
                </div>

                <div className={styles.roomDivider} />

                <div className={styles.amenitiesSection}>
                  <h4 className={styles.amenitiesTitle}>KEY AMENITIES</h4>
                  <div className={styles.amenitiesGrid}>
                    {room.amenities.map((a) => (
                      <span key={a} className={styles.amenityTag}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={styles.roomDivider} />

                <div className={styles.roomPriceRow}>
                  <div>
                    <span className={styles.priceLabel}>{room.price === "Included" ? "" : "FROM"}</span>
                    <span className={styles.priceValue}>{room.price}</span>
                    {room.price !== "Included" && <span className={styles.priceUnit}>/night</span>}
                    {room.priceNote && <div className={styles.priceNote}>{room.priceNote}</div>}
                  </div>
                  {room.featured && (
                    <Link href="/booking" className="btn btn-primary">
                      Book Now
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
