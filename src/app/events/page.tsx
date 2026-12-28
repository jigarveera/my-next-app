import type { Metadata } from 'next';
import Link from 'next/link'
import { ExternalLink } from 'lucide-react';
import { getEvents } from '@/controllers/event.controller'

export const metadata: Metadata = {
    title: "Events",
    description: "Welcome to Mumbai get together events page"
}

const Events = async () => {

    const events = await getEvents();

    return (
        <main
        className="w-full flex justify-center items-center flex-col gap-6">
            <div
            className="w-full flex flex-col">
                <h1
                className="text-2xl font-semibold">
                    Welcome to Events page
                </h1>
                <p>event listing is available below</p>
            </div>
            {/* <NavigateButton path="/events/create" title="Create" /> */}

            <div
            className="w-full flex flex-col p-8 gap-4 bg-gray-900/50 rounded-2xl">
                {events.map((event) => (
                    <div
                    key={event.id}
                    className={`w-full flex p-2 bg-gray-900 rounded-xl justify-between items-center`}>
                        <button
                        className={`text-black bg-white rounded-lg px-2 py-1`}>
                            {event.id}
                        </button>
                        <h1
                        className={`text-white font-semibold`}>
                            {event.title}
                        </h1>
                        <p>
                            {event.description}
                        </p>
                        <Link
                        href={`/events/${event.id}`}
                        className={`bg-white p-2 rounded-lg active:scale-95 transition-transform duration-100`}>
                            <ExternalLink color='black' className="font-semibold"/>
                        </Link>
                    </div>
                ))}
            </div>
        </main>
    )
}

export default Events;