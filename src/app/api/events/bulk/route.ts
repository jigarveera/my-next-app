import { createEvents } from "@/controllers/event.controller";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        if (!Array.isArray(body) || body.length === 0) {
            return Response.json(
                { message: "Provide an array of events" },
                { status: 400 }
            );
        }

        const events = await createEvents(body);

        return Response.json(
            {
                success: true,
                message: "Events created successfully",
                count: events.length,
                data: events,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error(error);

        return Response.json(
            { message: "Failed to create events" },
            { status: 500 }
        );
    }
}