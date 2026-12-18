export const R2_BASE =
  process.env.NEXT_PUBLIC_R2_BASE ??
  "https://pub-7e07910b633646b4aea20e5c0b782763.r2.dev";

export const img = (path: string) => `${R2_BASE}${path}`;

/** Builds zero-padded gallery URLs: gallery("srms", 3) → .../srms/images/01.jpg … 03.jpg */
export const gallery = (folder: string, count: number, ext = "jpg") =>
  Array.from({ length: count }, (_, i) =>
    img(`/projects/${folder}/images/${String(i + 1).padStart(2, "0")}.${ext}`)
  );
