export const DANGER_ZONE_COPY = {
  title: "Danger zone",
  turnOffLabel: "Turn off website",
  turnOffHelp: "The public site stops showing this school. Nothing is deleted, and you can turn it back on.",
  turnOnLabel: "Turn website back on",
  turnOnHelp: "The website is off. Turning it on makes the public site show this school again.",
  confirmTitle: (name: string) => `Turn off the website for ${name}?`,
  confirmBody: "Visitors will no longer see this school's site after its next rebuild. Staff can still sign in to the admin.",
  confirm: "Turn off website",
  cancel: "Cancel",
};
