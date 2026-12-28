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

    return {
        title: event.title,
        description: event.description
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