import AddCircleOutlineOutlinedIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import { useState } from "react";
import { styled } from "@mui/material";

type Props = {
  onChanged: (arg: Blob) => void;
};

const ImagePreviewBox = styled("div")({
  background: "#ffffff",
  border: "1px solid #777777",
  boxSizing: "border-box",
  borderRadius: 5,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: 300,
  height: 300,
  cursor: "pointer",
});

export const UploadButton = ({ onChanged }: Props) => {
  const [image, setImage] = useState<Blob | null>();
  const [fileUrl, setFileUrl] = useState<any>("");

  const onSelectedFile = async (target: any) => {
    window.scrollTo(0, 0);
    const files = target.files;

    if (
      files &&
      files.length > 0 &&
      ["png", "jpg", "jpeg"].includes(files[0].type.split("/")[1])
    ) {
      let img = files[0];
      setFileUrl(URL.createObjectURL(img));
      onChanged(img);
      setImage(img);
      target.value = null;
    }
  };

  return (
    <>
      <label htmlFor="image-upload">
        <ImagePreviewBox>
          {image ? (
            <img
              src={fileUrl}
              alt=""
              style={{ width: "100%", height: "auto", borderRadius: 5 }}
            />
          ) : (
            <AddCircleOutlineOutlinedIcon />
          )}
        </ImagePreviewBox>
      </label>
      <input
        id="image-upload"
        type="file"
        style={{ display: "none" }}
        accept="*;capture=camera"
        onChange={({ target }) => onSelectedFile(target)}
      />
    </>
  );
};
