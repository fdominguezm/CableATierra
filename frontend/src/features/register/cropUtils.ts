export default async function getCroppedImg(imageSrc: string, crop: any, fileName: string) {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const diameter = Math.min(crop.width, crop.height);
    canvas.width = diameter;
    canvas.height = diameter;

    if (ctx) {
        ctx.beginPath();
        ctx.arc(diameter / 2, diameter / 2, diameter / 2, 0, 2 * Math.PI);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(
            image,
            crop.x,
            crop.y,
            crop.width,
            crop.height,
            0,
            0,
            diameter,
            diameter
        );
    }

    return new Promise<{ file: File; previewUrl: string }>((resolve) => {
        canvas.toBlob((blob) => {
            if (!blob) throw new Error("Canvas is empty");
            const file = new File([blob], fileName, { type: "image/jpeg" });
            const previewUrl = URL.createObjectURL(blob);
            resolve({ file, previewUrl });
        }, "image/jpeg");
    });
}

function createImage(url: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.addEventListener("load", () => resolve(image));
        image.addEventListener("error", (error) => reject(error));
        image.setAttribute("crossOrigin", "anonymous");
        image.src = url;
    });
}
