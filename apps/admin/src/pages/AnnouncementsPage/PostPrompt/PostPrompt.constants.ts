export const POST_PROMPT_COPY = {
  prompt: (schoolName: string) => (schoolName === "" ? "What is the news?" : `What is the news, ${schoolName}?`),
  photo: "Add a photo",
};

export const POST_PROMPT_ICON_SIZE = 18;
