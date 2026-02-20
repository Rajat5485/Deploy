import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const commentSchema = new Schema(
  {
    content: {
      type: String,
      required: true
     
    },

    // kis video pe comment hai
    video: {
      type: Schema.Types.ObjectId,
      ref: "Video",
      required: true
    },

    // kis user ne comment kiya
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true   // createdAt, updatedAt automatic
  }
);

// pagination plugin
commentSchema.plugin(mongooseAggregatePaginate);

// model export
export const Comment = mongoose.model("Comment", commentSchema);
