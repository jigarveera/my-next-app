import { connectDB } from '@/config/mongodb.config';
import Event, { type IEvent } from "@/models/event.model";

export const getEvents = async () => {
    await connectDB();

    return Event.find().sort({ createdAt: -1 });
};

export const getEventById = async (id: string) => {
    await connectDB();

    return Event.findById(id);
}

export const createEvent = async (data: IEvent) => {
    await connectDB();

    return Event.create(data);
}

export const createEvents = async (data: IEvent[]) => {
    await connectDB();

    return Event.insertMany(data);
}

export const updateEvent = async (id: string, data: IEvent) => {
    await connectDB();

    return Event.findByIdAndUpdate(id, data, {
        returnDocument: 'after',
        runValdators: true
    })
}

export const deleteEvent = async (id: string) => {
    await connectDB();

    return Event.findByIdAndDelete(id);
}