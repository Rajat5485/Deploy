import mongoose, { Schema } from "mongoose";

const likeSchema = new Schema(
  {
    // kis user ne like kiya
    likedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
     
    },

    // agar comment pe like hai
    comment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      
    },

    // agar video pe like hai
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      
    },

    // agar tweet pe like hai
    tweet: {
      type: Schema.Types.ObjectId,
      ref: "Tweet",
     
    }
  },
  {
    timestamps: true
  }
);

export const Like = mongoose.model("Like", likeSchema);
