import { getEventById } from '@/controllers/event.controller';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

type Props = {
    params: Promise<{ id: string }>;
};

export const generateMetadata = async (
    { params }: Props
): Promise<Metadata> => {
    const { id } = await params;
    const event = await getEventById(id);

    if (!event) {
        return {
            title: "Event Not Found"
        };
    }

    const url = `https://my-next-app-three-eta-60.vercel.app/events/${event._id}`

    return {
        title: event.title,
        description: event.description,
        openGraph: {
            title: event.title,
            description: event.description,
            type: "website",
            url: url,
            images: [
                {
                    url: "/logo/logo01.avif",
                    width: 300,
                    height: 300,
                    alt: event.title
                }
            ]
        },
    };
};

const EventDetails = async ({ params }: Props) => {
    const { id } = await params;

    const event = await getEventById(id);

    if (!event) {
        notFound();
    }

    return (
        <main className="w-full flex flex-col space-y-4 justify-center items-center">
            <h1 className="text-3xl font-semibold">
                {event.title}
            </h1>

            <p>Event ID: {String(event._id)}</p>
        </main>
    );
};

export default EventDetails;