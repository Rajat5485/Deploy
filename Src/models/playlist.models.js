import mongoose, { Schema } from "mongoose";

const playlistSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      
    },

    description: {
      type: String,
      trim: true
    },

    // playlist me kaun-kaun si videos hain
    videos: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video"
      }
    ],

    // playlist kis user ki hai
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      
    }
  },
  {
    timestamps: true
  }
);

export const Playlist = mongoose.model("Playlist", playlistSchema);
