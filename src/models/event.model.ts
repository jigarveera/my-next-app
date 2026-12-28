import mongoose, { Schema, models, model } from "mongoose";

export interface IEvent {
    title: string,
    description: string
}

const eventSchema = new Schema<IEvent>(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true,
            minLength: [3, "Description should have minimum 3 characters."],
            maxLength: [256, "Description should have maximum 256 characters"]
        }
    }, 
    {
        timestamps: true
    }
)

const Event = (models.Event as mongoose.Model<IEvent> | undefined) ?? model<IEvent>("Event", eventSchema);

export default Event;

// Next.js reloads modules during development. Reusing an existing mongoose model prevents the following error.
// OverwriteModelError: Cannot overwrite 'Event' model once compiled.