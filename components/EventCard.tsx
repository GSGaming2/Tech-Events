"use client";

import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

interface props {
    title: string;
    slug: string;
    description: string;
    date: string;
    location: string;
    image: string;
}

const EventCard = ({title, slug, description, date, location, image}: props) => {
    return (
        <Link href={`/events${slug}`} id="event-card" onClick={() => {
            if (posthog.__loaded) posthog.capture("featured_event_clicked", { event_slug: slug });
        }}>
            <Image src={image} alt={title} width={400} height={400} className="poster" />

            <div className="flex flex-row-gap-2">
                <Image src="/icons/pin.svg" alt="location" width={14} height={14} />
                <p>{location}</p>
            </div>

            <p className="title">{title}</p>
            <p className="description">{description}</p>

            <div className="flex flex-row-gap-2">
                <Image src="/icons/calendar.svg" alt="date" width={14} height={14} />
                <p>{date}</p>
            </div>
        </Link>
    )
}
export default EventCard
