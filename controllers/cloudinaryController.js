import crypto from "crypto";

export const generateSignature = (req, res) => {
  const timestamp = Math.round(Date.now() / 1000);
  const folder = "profile_pictures";
  const uploadPreset = "profile_pictures_preset"; // must be signed preset in Cloudinary

  // order matters: folder + timestamp + upload_preset
  const stringToSign = `folder=${folder}&timestamp=${timestamp}&upload_preset=${uploadPreset}`;

  const signature = crypto
    .createHash("sha1")
    .update(stringToSign + process.env.CLOUDINARY_API_SECRET)
    .digest("hex");

  res.json({
    timestamp,
    signature,
    folder,
    uploadPreset,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  });
};


