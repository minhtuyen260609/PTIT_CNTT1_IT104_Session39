import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

interface FormValues {
  files: FileList;
}

export default function MultiUpload() {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [urls, setUrls] = useState<string[]>([]);

  const onSubmit = async (data: FormValues) => {
    const uploadedUrls: string[] = [];

    for (const file of Array.from(data.files)) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "YOUR_UPLOAD_PRESET"); // thay preset của bạn

      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload",
        formData
      );

      uploadedUrls.push(res.data.secure_url);
    }

    setUrls(uploadedUrls);
    reset();
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-bold mb-4">Upload nhiều file lên Cloudinary</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="file"
          multiple
          {...register("files", { required: true })}
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Upload
        </button>
      </form>

      <div className="grid grid-cols-3 gap-4 mt-6">
        {urls.map((url, i) => (
          <img key={i} src={url} alt="uploaded" className="rounded shadow" />
        ))}
      </div>
    </div>
  );
}
