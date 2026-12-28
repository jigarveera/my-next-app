import {
    getEvents,
    createEvent,
} from "@/controllers/event.controller";

export async function GET() {
    try {
        const events = await getEvents();

        return Response.json({
            success: true,
            data: events,
        });
    } catch {
        return Response.json(
            { message: "Failed to fetch events" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (
            typeof body?.title !== "string" ||
            !body.title.trim() ||
            typeof body?.description !== "string" ||
            !body.description.trim()
        ) {
            return Response.json(
                { message: "Title and description are required" },
                { status: 400 }
            );
        }

        const event = await createEvent({
            title: body.title,
            description: body.description,
        });

        return Response.json(
            {
                success: true,
                data: event,
            },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof SyntaxError) {
            return Response.json(
                { message: "Invalid JSON" },
                { status: 400 }
            );
        }

        return Response.json(
            { message: "Failed to create event" },
            { status: 500 }
        );
    }
}