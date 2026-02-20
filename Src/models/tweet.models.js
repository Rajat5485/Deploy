import mongoose, { Schema } from "mongoose";

const tweetSchema = new Schema(
  {
    // kis user ne tweet kiya
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
     
    },

    // tweet ka text
    content: {
      type: String,
      required: true,
     
    }
  },
  {
    timestamps: true
  }
);

export const Tweet = mongoose.model("Tweet", tweetSchema);
