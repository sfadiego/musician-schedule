/** La imagen como data URL. Falla si el contenido no es una imagen, aunque el nombre lo diga. */
export async function readImage(file: File): Promise<string> {
  (await createImageBitmap(file)).close();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => (typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Lectura vacía")));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
