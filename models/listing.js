const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js") 

let listingSchema = new Schema({
    title:{
        type:String,
        required: true
    },
    description:{
        type:String,
        required:true
    },
    image:{
        // type:String,
        // default:"https://www.istockphoto.com/photo/random-nature-gm1481183606-508564057",
        // set: (v) => v==="" ?"https://www.istockphoto.com/photo/random-nature-gm1481183606-508564057": v,
        url: String,
        filename : String,
    },
    price:{
        type:Number,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    reviews :[
        {
            type :Schema.Types.ObjectId,
            ref:"Review",
        },
    ],
    owner : {
        type:Schema.Types.ObjectId,
        ref:"User",
    },   
  geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
});

listingSchema.post("findOneAndDelete", async (listing)=>{
    if(listing){
        await Review.deleteMany({ _id: { $in: listing.reviews}});
    }
});

let Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;
