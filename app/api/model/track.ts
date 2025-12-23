import mongoose, { Document } from "mongoose";

export interface ITrack extends Document {
    lyrics: string;
    title: string;
    prompt: string;
    modelType: string;
    genre: string;
    mood: string;
    vocal_gender: string;
    instrument: string;
    duration: number;
    temperature: number;
    speed: string;
    language: string;
    format: string;
    tags: string[];
    url: string;
    bannerImage: string;
    bannerMimeType: string;

    createdAt: Date;
}

const TrackSchema = new mongoose.Schema<ITrack>({
    lyrics: {
        type: String,
        default: null
    },
    title: {
        type: String,
        default: null
    },
    prompt: {
        type: String,
        default: null
    },
    modelType: {
        type: String,
        default: null
    },
    genre: {
        type: String,
        default: null
    },
    mood: {
        type: String,
        default: null
    },
    vocal_gender: {
        type: String,
        default: null
    },
    instrument: {
        type: String,
        default: null
    },
    duration: {
        type: Number,
        default: 0
    },
    temperature: {
        type: Number,
        default: 0
    },
    speed: {
        type: String,
        default: null
    },
    language: {
        type: String,
        efault: null
    },
    tags: [String],
    url: {
        type: String,
        default: null
    },
    bannerImage: {
        type:String,
        default: null
    },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Track ||
    mongoose.model<ITrack>("Track", TrackSchema);
