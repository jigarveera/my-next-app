import mongoose from "mongoose";
import {
    getEventById,
    updateEvent,
    deleteEvent,
} from "@/controllers/event.controller";

type Context = {
    params: Promise<{ id: string }>;
};

export async function GET(
    request: Request,
    { params }: Context
) {
    const { id } = await params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return Response.json(
            { message: "Invalid event ID" },
            { status: 400 }
        );
    }

    const event = await getEventById(id);

    if (!event) {
        return Response.json(
            { message: "Event not found" },
            { status: 404 }
        );
    }

    return Response.json({
        success: true,
        data: event,
    });
}

export async function PUT(
    request: Request,
    { params }: Context
) {
    const { id } = await params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return Response.json(
            { message: "Invalid event ID" },
            { status: 400 }
        );
    }

    const body = await request.json().catch(() => null);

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

    const event = await updateEvent(id, {
        title: body.title,
        description: body.description,
    });

    if (!event) {
        return Response.json(
            { message: "Event not found" },
            { status: 404 }
        );
    }

    return Response.json({
        success: true,
        data: event,
    });
}

export async function DELETE(
    request: Request,
    { params }: Context
) {
    const { id } = await params;

    if (!mongoose.isObjectIdOrHexString(id)) {
        return Response.json(
            { message: "Invalid event ID" },
            { status: 400 }
        );
    }

    const event = await deleteEvent(id);

    if (!event) {
        return Response.json(
            { message: "Event not found" },
            { status: 404 }
        );
    }

    return Response.json({
        success: true,
        message: "Event deleted successfully",
    });
}