import fs from "fs/promises";

export const deleteFiles = async (filepath) => {
  await fs.unlink(filepath);
};
